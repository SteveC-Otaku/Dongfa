"use client";
import { useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  partNumber: string;
  brand?: string;
  category?: string;
  model?: string;
  interchange?: string;
  nwKg?: number;
  gwNoPalletKg?: number;
  gwWithPalletKg?: number;
  castNetKg?: number;
  castGrossKg?: number;
  volumeWithFrame?: string;
  volumeNoV?: string;
  coverImage?: string;
  images: string[];
  quoteFile?: string;
  specsFile?: string;
  createdAt: string;
  updatedAt: string;
};

const AUTH_HEADER = () => {
  const token = btoa("admin:admin");
  return { Authorization: `Basic ${token}` };
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [showTemplate, setShowTemplate] = useState(false);
  const [uploadProductId, setUploadProductId] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [manageImages, setManageImages] = useState<{ productId: string; images: string[] } | null>(null);
  const [uploadFiles, setUploadFiles] = useState<{ productId: string; type: "quote" | "specs"; file: File | null } | null>(null);
  const [manual, setManual] = useState({
    partNumber: "",
    brand: "",
    nwKg: "",
    gwNoPalletKg: "",
    gwWithPalletKg: "",
    castNetKg: "",
    castGrossKg: "",
    volumeWithFrame: "",
    interchange: "",
  });

  const token = useMemo(() => (typeof window !== "undefined" ? localStorage.getItem("admin-auth") || "" : ""), []);

  useEffect(() => {
    if (token) {
      setAuthed(true);
      fetchProducts();
    }
  }, [token]);

  async function login() {
    localStorage.setItem("admin-auth", "admin");
    setAuthed(true);
    await fetchProducts();
  }

  async function fetchProducts() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (e: any) {
      setError(e?.message || "加载失败");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    if (!files || files.length === 0) return;
    if (!uploadProductId) {
      setMessage("请选择要关联的产品后再上传图片");
      return;
    }
    setMessage(null);
    const formData = new FormData();
    files.forEach((f) => formData.append("file", f));
    formData.append("productId", uploadProductId);
    formData.append("fileType", "image");
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: AUTH_HEADER(),
      body: formData,
    });
    if (!res.ok) {
      setMessage("上传失败");
      return;
    }
    const data = await res.json();
    setMessage(`上传成功，共 ${data.urls?.length || 0} 张`);
    setFiles([]);
    await fetchProducts();
  }

  async function handleUploadFile() {
    if (!uploadFiles || !uploadFiles.file) return;
    setMessage(null);
    const formData = new FormData();
    formData.append("file", uploadFiles.file);
    formData.append("productId", uploadFiles.productId);
    formData.append("fileType", uploadFiles.type);
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: AUTH_HEADER(),
      body: formData,
    });
    if (!res.ok) {
      setMessage("上传失败");
      return;
    }
    setMessage(`上传成功`);
    setUploadFiles(null);
    await fetchProducts();
  }

  async function handleImport() {
    if (!excelFile) return;
    setMessage(null);
    const formData = new FormData();
    formData.append("file", excelFile);
    const res = await fetch("/api/products/import", {
      method: "POST",
      headers: AUTH_HEADER(),
      body: formData,
    });
    if (!res.ok) {
      const text = await res.text();
      setMessage(`导入失败：${res.status} ${text}`);
      return;
    }
    const data = await res.json();
    setMessage(`导入成功，新增 ${data.imported} 条`);
    setExcelFile(null);
    await fetchProducts();
  }

  async function handleManualSubmit() {
    setMessage(null);
    const payload: any = {
      ...manual,
      nwKg: manual.nwKg ? Number(manual.nwKg) : undefined,
      gwNoPalletKg: manual.gwNoPalletKg ? Number(manual.gwNoPalletKg) : undefined,
      gwWithPalletKg: manual.gwWithPalletKg ? Number(manual.gwWithPalletKg) : undefined,
      castNetKg: manual.castNetKg ? Number(manual.castNetKg) : undefined,
      castGrossKg: manual.castGrossKg ? Number(manual.castGrossKg) : undefined,
    };
    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...AUTH_HEADER(),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const text = await res.text();
      setMessage(`保存失败：${res.status} ${text}`);
      return;
    }
    setMessage("保存成功");
    setManual({
      partNumber: "",
      brand: "",
      nwKg: "",
      gwNoPalletKg: "",
      gwWithPalletKg: "",
      castNetKg: "",
      castGrossKg: "",
      volumeWithFrame: "",
      interchange: "",
    });
    await fetchProducts();
  }

  async function handleDelete(id: string) {
    if (!confirm("确认删除该产品？")) return;
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
      headers: AUTH_HEADER(),
    });
    if (!res.ok) {
      const text = await res.text();
      setMessage(`删除失败：${res.status} ${text}`);
      return;
    }
    setMessage("删除成功");
    await fetchProducts();
  }

  async function handleBulkDelete() {
    if (selectedIds.length === 0) return;
    if (!confirm(`确认删除选中的 ${selectedIds.length} 条产品？`)) return;
    for (const id of selectedIds) {
      await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: AUTH_HEADER(),
      });
    }
    setSelectedIds([]);
    setMessage("批量删除完成");
    await fetchProducts();
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">
          <h1 className="text-h2 font-semibold text-center text-gray-900" style={{ lineHeight: '1.30' }}>后台登录</h1>
          <p className="text-center text-caption text-gray-500">测试账号/密码：admin / admin</p>
          <button
            onClick={login}
            className="btn-primary w-full"
          >
            直接登录
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-h2 font-semibold text-gray-900" style={{ lineHeight: '1.30' }}>产品后台</h1>
          <p className="text-caption text-gray-500">Excel 导入 + 手动录入 + 图片上传（本地存储）</p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("admin-auth");
            setAuthed(false);
          }}
          className="btn-secondary"
        >
          退出
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-300">
          <h2 className="text-h4 font-medium mb-4 text-gray-900" style={{ lineHeight: '1.40' }}>上传图片</h2>
          <div className="select-field mb-4">
            <select
              value={uploadProductId}
              onChange={(e) => setUploadProductId(e.target.value)}
            >
              <option value="">选择要关联的产品</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.partNumber} {p.brand ? `(${p.brand})` : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="file-input-wrapper mb-4">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files || []))}
              id="image-upload"
            />
            <label htmlFor="image-upload" className="file-input-button">
              <span className="file-input-button-icon">📁</span>
              <span>选择图片文件</span>
            </label>
          </div>
          {files.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2 mb-4">
              {files.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-1.5 bg-gradient-to-r from-gray-50 to-gray-100 text-caption shadow-sm transition-all hover:shadow-md"
                >
                  <span className="truncate max-w-[140px] text-gray-700">{f.name}</span>
                  <button
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    className="ml-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full w-5 h-5 flex items-center justify-center transition-all"
                    title="删除"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={handleUpload}
            className="btn-primary"
          >
            上传
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border border-gray-300">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h4 font-medium text-gray-900" style={{ lineHeight: '1.40' }}>导入 Excel</h2>
            <button
              onClick={() => setShowTemplate(true)}
              className="btn-ghost"
            >
              查看模板
            </button>
          </div>
          <div className="file-input-wrapper mb-4">
            <input
              type="file"
              accept=".xls,.xlsx,.csv"
              onChange={(e) => setExcelFile(e.target.files?.[0] || null)}
              id="excel-upload"
            />
            <label htmlFor="excel-upload" className="file-input-button">
              <span className="file-input-button-icon">📊</span>
              <span>{excelFile ? excelFile.name : "选择 Excel 文件"}</span>
            </label>
          </div>
          <button
            onClick={handleImport}
            className="btn-success"
          >
            导入
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border border-gray-300 md:col-span-2">
          <h2 className="text-h4 font-medium mb-4 text-gray-900" style={{ lineHeight: '1.40' }}>手动录入产品</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <input
              placeholder="零件号*"
              value={manual.partNumber}
              onChange={(e) => setManual({ ...manual, partNumber: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="品牌"
              value={manual.brand}
              onChange={(e) => setManual({ ...manual, brand: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="曲轴零件号互换关系表"
              value={manual.interchange}
              onChange={(e) => setManual({ ...manual, interchange: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="NW (kg)"
              value={manual.nwKg}
              onChange={(e) => setManual({ ...manual, nwKg: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="GW不含托盘 (kg)"
              value={manual.gwNoPalletKg}
              onChange={(e) => setManual({ ...manual, gwNoPalletKg: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="GW含托盘 (kg)"
              value={manual.gwWithPalletKg}
              onChange={(e) => setManual({ ...manual, gwWithPalletKg: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="铸净重 (kg)"
              value={manual.castNetKg}
              onChange={(e) => setManual({ ...manual, castNetKg: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="铸毛重 (kg)"
              value={manual.castGrossKg}
              onChange={(e) => setManual({ ...manual, castGrossKg: e.target.value })}
              className="input-field"
            />
            <input
              placeholder="volume含支架（外箱尺寸）"
              value={manual.volumeWithFrame}
              onChange={(e) => setManual({ ...manual, volumeWithFrame: e.target.value })}
              className="input-field"
            />
          </div>
          <button
            onClick={handleManualSubmit}
            className="btn-primary mt-4"
          >
            保存
          </button>
        </div>
      </div>

      {message && <div className="p-3 bg-blue-50 text-blue-700 rounded-4 text-body">{message}</div>}
      {error && <div className="p-3 bg-red-50 text-red-700 rounded-4 text-body">{error}</div>}

      {showTemplate && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full p-6 space-y-4 border border-gray-300">
            <div className="flex items-center justify-between">
              <h3 className="text-h3 font-medium text-gray-900" style={{ lineHeight: '1.35' }}>Excel 模板字段</h3>
              <button
                onClick={() => setShowTemplate(false)}
                className="btn-ghost"
              >
                关闭
              </button>
            </div>
            <p className="text-body text-gray-700">
              支持 .xls/.xlsx/.csv，列名可用下表，至少需要"零件号"。数字列可留空。
            </p>
            <div className="overflow-auto border border-gray-300 rounded-4">
              <table className="min-w-full text-table-cell">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left font-medium text-table-header">列名</th>
                    <th className="p-3 text-left font-medium text-table-header">说明</th>
                    <th className="p-3 text-left font-medium text-table-header">示例</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["零件号", "必填，唯一标识", "VOLVO D11"],
                    ["品牌", "品牌/客户名称", "VOLVO"],
                    ["曲轴零件号互换关系表", "互换/替换说明", "1110*298*320"],
                    ["NW (kg)", "净重", "12.5"],
                    ["GW (kg)不含托盘", "毛重（不含托盘）", "13.0"],
                    ["GW (kg)含托盘", "毛重（含托盘）", "18.0"],
                    ["铸净重(kg)", "铸件净重", "11.8"],
                    ["铸毛重(kg)", "铸件毛重", "12.4"],
                    ["volume含支架（外箱尺寸）", "外箱尺寸（含支架）", "120*50*40cm"],
                  ].map(([name, desc, sample], idx) => (
                    <tr key={name} className={`border-t border-gray-300 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="p-3 font-medium text-gray-900">{name}</td>
                      <td className="p-3 text-gray-700">{desc}</td>
                      <td className="p-3 text-gray-500">{sample}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-caption text-gray-500 space-y-1">
              <p>备用列名兼容：零件号/partNumber/part_number；互换关系：曲轴零件号互换关系表；volume 列兼容括号全角/半角写法。</p>
              <p>若需预设图片：先在上方"上传图片"获得 URL，填入 images 列即可。</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow border border-gray-300">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-h4 font-medium text-gray-900" style={{ lineHeight: '1.40' }}>产品列表（{products.length}）</h2>
          <div className="flex gap-2">
            <button
              onClick={fetchProducts}
              className="btn-secondary"
              style={{ fontSize: '13px', height: '36px', padding: '0 16px' }}
            >
              刷新
            </button>
            <button
              onClick={handleBulkDelete}
              className="btn-danger"
              disabled={selectedIds.length === 0}
            >
              批量删除
            </button>
          </div>
        </div>
        {loading ? (
          <p className="text-sm text-gray-500">加载中...</p>
        ) : (
          <div className="overflow-auto">
            <table className="min-w-full text-table-cell">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === products.length && products.length > 0}
                      onChange={(e) =>
                        setSelectedIds(e.target.checked ? products.map((p) => p.id) : [])
                      }
                    />
                  </th>
                  <th className="p-3 font-medium text-table-header">封面</th>
                  <th className="p-3 font-medium text-table-header">零件号</th>
                  <th className="p-3 font-medium text-table-header">品牌</th>
                  <th className="p-3 font-medium text-table-header">互换关系</th>
                  <th className="p-3 font-medium text-table-header">NW</th>
                  <th className="p-3 font-medium text-table-header">GW不含托盘</th>
                  <th className="p-3 font-medium text-table-header">GW含托盘</th>
                  <th className="p-3 font-medium text-table-header">铸净重</th>
                  <th className="p-3 font-medium text-table-header">铸毛重</th>
                  <th className="p-3 font-medium text-table-header">volume含支架（外箱尺寸）</th>
                  <th className="p-3 font-medium text-table-header">图片数</th>
                  <th className="p-3 font-medium text-table-header">报价</th>
                  <th className="p-3 font-medium text-table-header">规格表</th>
                  <th className="p-3 font-medium text-table-header">操作</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, idx) => (
                  <tr key={p.id} className={`border-t border-gray-300 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(p.id)}
                        onChange={(e) =>
                          setSelectedIds((prev) =>
                            e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id)
                          )
                        }
                      />
                    </td>
                    <td className="p-3">
                      {p.coverImage ? (
                        <img
                          src={p.coverImage}
                          alt="cover"
                          className="h-12 w-16 object-cover rounded-4 cursor-pointer"
                          onClick={() => setPreviewImage(p.coverImage!)}
                        />
                      ) : (
                        <span className="text-gray-500">无</span>
                      )}
                    </td>
                    <td className="p-3 text-gray-900">{p.partNumber}</td>
                    <td className="p-3 text-gray-700">{p.brand || "-"}</td>
                    <td className="p-3 text-gray-700">{p.interchange || "-"}</td>
                    <td className="p-3 text-gray-700">{p.nwKg ?? "-"}</td>
                    <td className="p-3 text-gray-700">{p.gwNoPalletKg ?? "-"}</td>
                    <td className="p-3 text-gray-700">{p.gwWithPalletKg ?? "-"}</td>
                    <td className="p-3 text-gray-700">{p.castNetKg ?? "-"}</td>
                    <td className="p-3 text-gray-700">{p.castGrossKg ?? "-"}</td>
                    <td className="p-3 text-gray-700">{p.volumeWithFrame || "-"}</td>
                    <td className="p-3 text-gray-700">{p.images?.length || 0}</td>
                    <td className="p-3">
                      {p.quoteFile ? (
                        <div className="flex items-center gap-2">
                          <span className="badge-success">已上传</span>
                          <button
                            onClick={async () => {
                              if (!confirm("确认删除报价文件？")) return;
                              const res = await fetch(`/api/products/${p.id}`, {
                                method: "PUT",
                                headers: {
                                  "Content-Type": "application/json",
                                  ...AUTH_HEADER(),
                                },
                                body: JSON.stringify({ quoteFile: null }),
                              });
                              if (res.ok) {
                                setMessage("删除成功");
                                await fetchProducts();
                              } else {
                                setMessage("删除失败");
                              }
                            }}
                            className="btn-danger"
                            style={{ fontSize: '12px', height: '28px', padding: '0 12px' }}
                          >
                            删除
                          </button>
                        </div>
                      ) : (
                        <span className="badge-gray">未上传</span>
                      )}
                    </td>
                    <td className="p-3">
                      {p.specsFile ? (
                        <div className="flex items-center gap-2">
                          <span className="badge-success">已上传</span>
                          <button
                            onClick={async () => {
                              if (!confirm("确认删除规格表文件？")) return;
                              const res = await fetch(`/api/products/${p.id}`, {
                                method: "PUT",
                                headers: {
                                  "Content-Type": "application/json",
                                  ...AUTH_HEADER(),
                                },
                                body: JSON.stringify({ specsFile: null }),
                              });
                              if (res.ok) {
                                setMessage("删除成功");
                                await fetchProducts();
                              } else {
                                setMessage("删除失败");
                              }
                            }}
                            className="btn-danger"
                            style={{ fontSize: '12px', height: '28px', padding: '0 12px' }}
                          >
                            删除
                          </button>
                        </div>
                      ) : (
                        <span className="badge-gray">未上传</span>
                      )}
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="btn-danger"
                        >
                          删除
                        </button>
                        <button
                          onClick={() => setManageImages({ productId: p.id, images: p.images || [] })}
                          className="btn-image"
                        >
                          图片
                        </button>
                        <button
                          onClick={() => setUploadFiles({ productId: p.id, type: "quote", file: null })}
                          className="btn-quote"
                        >
                          报价
                        </button>
                        <button
                          onClick={() => setUploadFiles({ productId: p.id, type: "specs", file: null })}
                          className="btn-specs"
                        >
                          规格表
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {previewImage && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white rounded-lg shadow-2xl p-4 max-w-4xl w-full border border-gray-300">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setPreviewImage(null)}
                className="btn-ghost"
              >
                关闭
              </button>
            </div>
            <div className="w-full">
              <img src={previewImage} alt="预览" className="max-h-[75vh] w-full object-contain rounded-4" />
            </div>
          </div>
        </div>
      )}

      {manageImages && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-4xl w-full space-y-4 border border-gray-300">
            <div className="flex items-center justify-between">
              <h3 className="text-h3 font-medium text-gray-900" style={{ lineHeight: '1.35' }}>图片管理（{manageImages.images.length}）</h3>
              <button
                onClick={() => setManageImages(null)}
                className="btn-ghost"
              >
                关闭
              </button>
            </div>
            {manageImages.images.length === 0 ? (
              <p className="text-body text-gray-500">暂无图片</p>
            ) : (
              <div className="grid sm:grid-cols-3 md:grid-cols-4 gap-3">
                {manageImages.images.map((img) => (
                  <div key={img} className="relative group border border-gray-300 rounded-4 overflow-hidden">
                    <img
                      src={img}
                      alt="img"
                      className="w-full h-32 object-cover cursor-pointer"
                      onClick={() => setPreviewImage(img)}
                    />
                    <button
                      onClick={async () => {
                        const res = await fetch(`/api/products/${manageImages.productId}/images`, {
                          method: "DELETE",
                          headers: {
                            "Content-Type": "application/json",
                            ...AUTH_HEADER(),
                          },
                          body: JSON.stringify({ url: img }),
                        });
                        if (res.ok) {
                          setManageImages((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  images: prev.images.filter((i) => i !== img),
                                }
                              : prev
                          );
                          await fetchProducts();
                        }
                      }}
                      className="absolute top-1 right-1 btn-danger opacity-0 group-hover:opacity-100 transition-all"
                      style={{ fontSize: '12px', height: '28px', padding: '0 12px' }}
                    >
                      删除
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {uploadFiles && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full space-y-4 border border-gray-300">
            <div className="flex items-center justify-between">
              <h3 className="text-h3 font-medium text-gray-900" style={{ lineHeight: '1.35' }}>
                {uploadFiles.type === "quote" ? "上传报价" : "上传规格表"}
              </h3>
              <button
                onClick={() => setUploadFiles(null)}
                className="btn-ghost"
              >
                关闭
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="file"
                accept={uploadFiles.type === "quote" ? ".pdf,.doc,.docx,.xls,.xlsx" : ".pdf,.doc,.docx,.xls,.xlsx"}
                onChange={(e) => setUploadFiles({ ...uploadFiles, file: e.target.files?.[0] || null })}
                className="w-full"
              />
              {uploadFiles.file && (
                <div className="p-3 bg-gray-100 rounded-4 text-body text-gray-700">
                  已选择: {uploadFiles.file.name}
                </div>
              )}
              <div className="flex gap-2">
                <button
                  onClick={handleUploadFile}
                  disabled={!uploadFiles.file}
                  className="btn-primary flex-1 disabled:opacity-50"
                >
                  上传
                </button>
                <button
                  onClick={() => setUploadFiles(null)}
                  className="btn-secondary"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

