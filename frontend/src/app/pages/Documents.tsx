import { useState } from "react";
import { Link } from "react-router";
import {
  FileText,
  Upload,
  Search,
  Filter,
  Download,
  Trash2,
  Eye,
  Calendar,
  Tag,
  AlertCircle,
  CheckCircle2,
  Clock,
  MoreVertical,
} from "lucide-react";

const mockDocuments = [
  {
    id: "1",
    name: "Contrato de Prestação de Serviços - Empresa XYZ",
    category: "Contratos",
    status: "Ativo",
    uploadDate: "2026-01-15",
    dueDate: "2026-08-15",
    size: "2.4 MB",
    company: "XYZ Ltda",
  },
  {
    id: "2",
    name: "Alvará de Funcionamento 2026",
    category: "Licenças",
    status: "Vencendo",
    uploadDate: "2025-06-01",
    dueDate: "2026-06-10",
    size: "1.2 MB",
    company: "Empresa Principal",
  },
  {
    id: "3",
    name: "NDA - Acordo de Confidencialidade",
    category: "Contratos",
    status: "Ativo",
    uploadDate: "2026-02-20",
    dueDate: "2026-12-31",
    size: "856 KB",
    company: "ABC Corp",
  },
  {
    id: "4",
    name: "Certificado Digital - Empresa",
    category: "Certificados",
    status: "Vencendo",
    uploadDate: "2025-07-01",
    dueDate: "2026-06-30",
    size: "512 KB",
    company: "Empresa Principal",
  },
  {
    id: "5",
    name: "Apólice de Seguro Empresarial",
    category: "Seguros",
    status: "Ativo",
    uploadDate: "2025-11-10",
    dueDate: "2026-11-20",
    size: "3.1 MB",
    company: "Seguradora XYZ",
  },
  {
    id: "6",
    name: "Licença de Software - Microsoft 365",
    category: "Licenças",
    status: "Ativo",
    uploadDate: "2026-01-05",
    dueDate: "2027-01-05",
    size: "245 KB",
    company: "Microsoft",
  },
  {
    id: "7",
    name: "Contrato de Locação - Escritório",
    category: "Contratos",
    status: "Vencido",
    uploadDate: "2023-03-01",
    dueDate: "2026-05-01",
    size: "1.8 MB",
    company: "Imobiliária ABC",
  },
  {
    id: "8",
    name: "Certidão Negativa de Débitos",
    category: "Certidões",
    status: "Ativo",
    uploadDate: "2026-04-15",
    dueDate: "2026-10-15",
    size: "678 KB",
    company: "Receita Federal",
  },
];

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const categories = ["all", "Contratos", "Licenças", "Certificados", "Seguros", "Certidões"];
  const statuses = ["all", "Ativo", "Vencendo", "Vencido"];

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || doc.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Ativo":
        return <CheckCircle2 className="w-4 h-4" />;
      case "Vencendo":
        return <AlertCircle className="w-4 h-4" />;
      case "Vencido":
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-700";
      case "Vencendo":
        return "bg-amber-100 text-amber-700";
      case "Vencido":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Documentos</h1>
          <p className="text-slate-600">Gerencie todos os seus documentos em um só lugar</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
          <Upload className="w-5 h-5" />
          Upload de Documento
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Total</p>
              <p className="text-2xl font-bold text-slate-900">{mockDocuments.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Ativos</p>
              <p className="text-2xl font-bold text-green-600">
                {mockDocuments.filter((d) => d.status === "Ativo").length}
              </p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Vencendo</p>
              <p className="text-2xl font-bold text-amber-600">
                {mockDocuments.filter((d) => d.status === "Vencendo").length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Vencidos</p>
              <p className="text-2xl font-bold text-red-600">
                {mockDocuments.filter((d) => d.status === "Vencido").length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="search"
              placeholder="Buscar por nome ou empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <Filter className="w-5 h-5 text-slate-600" />
            <span className="font-medium text-slate-700">Filtros</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="grid sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Categoria</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "Todas as Categorias" : cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "all" ? "Todos os Status" : status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-4 text-sm text-slate-600">
          Mostrando <strong>{filteredDocuments.length}</strong> de <strong>{mockDocuments.length}</strong> documentos
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Documento
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Categoria
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Vencimento
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Tamanho
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <Link
                          to={`/dashboard/documents/${doc.id}`}
                          className="font-medium text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {doc.name}
                        </Link>
                        <p className="text-sm text-slate-500">{doc.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{doc.category}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        doc.status
                      )}`}
                    >
                      {getStatusIcon(doc.status)}
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(doc.dueDate).toLocaleDateString("pt-BR")}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">{doc.size}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/dashboard/documents/${doc.id}`}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                        title="Ver detalhes"
                      >
                        <Eye className="w-4 h-4 text-slate-600 group-hover:text-blue-600" />
                      </Link>
                      <button
                        className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                        title="Download"
                      >
                        <Download className="w-4 h-4 text-slate-600 group-hover:text-green-600" />
                      </button>
                      <button
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4 text-slate-600 group-hover:text-red-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-slate-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 font-medium mb-2">Nenhum documento encontrado</p>
            <p className="text-sm text-slate-500">Tente ajustar seus filtros ou busca</p>
          </div>
        )}
      </div>
    </div>
  );
}
