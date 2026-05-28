import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  FileText,
  Calendar,
  Building2,
  Tag,
  Download,
  Edit,
  Trash2,
  Share2,
  AlertCircle,
  Clock,
  User,
  CheckCircle2,
} from "lucide-react";

export default function DocumentDetails() {
  const { id } = useParams();

  const document = {
    id: id || "1",
    name: "Contrato de Prestação de Serviços - Empresa XYZ",
    category: "Contratos",
    status: "Ativo",
    uploadDate: "2026-01-15",
    dueDate: "2026-08-15",
    size: "2.4 MB",
    company: "XYZ Ltda",
    description:
      "Contrato de prestação de serviços de consultoria empresarial com duração de 12 meses, renovável automaticamente.",
    uploadedBy: "Ana Silva",
    tags: ["Consultoria", "Renovável", "Importante"],
    notes:
      "Este contrato possui cláusula de renovação automática. Verificar com departamento jurídico 60 dias antes do vencimento.",
  };

  const history = [
    {
      action: "Documento criado",
      user: "Ana Silva",
      date: "2026-01-15 10:30",
      description: "Documento enviado para o sistema",
    },
    {
      action: "Documento aprovado",
      user: "Carlos Santos",
      date: "2026-01-16 14:20",
      description: "Aprovado pelo departamento jurídico",
    },
    {
      action: "Observação adicionada",
      user: "Ana Silva",
      date: "2026-01-20 09:15",
      description: "Adicionada nota sobre renovação automática",
    },
    {
      action: "Download realizado",
      user: "Maria Costa",
      date: "2026-02-10 16:45",
      description: "Arquivo baixado para revisão",
    },
  ];

  const relatedDocuments = [
    { id: "2", name: "NDA - Acordo de Confidencialidade", category: "Contratos" },
    { id: "3", name: "Proposta Comercial - XYZ", category: "Propostas" },
    { id: "4", name: "Contrato Anterior - XYZ 2025", category: "Contratos" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-700 border-green-200";
      case "Vencendo":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "Vencido":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Ativo":
        return <CheckCircle2 className="w-5 h-5" />;
      case "Vencendo":
        return <AlertCircle className="w-5 h-5" />;
      case "Vencido":
        return <Clock className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Back Button */}
      <Link
        to="/dashboard/documents"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-medium">Voltar para Documentos</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{document.name}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(
                  document.status
                )}`}
              >
                {getStatusIcon(document.status)}
                {document.status}
              </span>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Tag className="w-4 h-4" />
                {document.category}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Building2 className="w-4 h-4" />
                {document.company}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download
          </button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Editar
          </button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Compartilhar
          </button>
          <button className="px-4 py-2 border border-red-300 text-red-700 rounded-lg font-medium hover:bg-red-50 transition-colors flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Excluir
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Information Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Informações do Documento</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">
                  Data de Upload
                </label>
                <div className="flex items-center gap-2 text-slate-900">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {new Date(document.uploadDate).toLocaleDateString("pt-BR")}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">
                  Data de Vencimento
                </label>
                <div className="flex items-center gap-2 text-slate-900">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {new Date(document.dueDate).toLocaleDateString("pt-BR")}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Tamanho</label>
                <p className="text-slate-900">{document.size}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">
                  Enviado por
                </label>
                <div className="flex items-center gap-2 text-slate-900">
                  <User className="w-4 h-4 text-slate-400" />
                  {document.uploadedBy}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <label className="text-sm font-medium text-slate-600 mb-2 block">Descrição</label>
              <p className="text-slate-700 leading-relaxed">{document.description}</p>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <label className="text-sm font-medium text-slate-600 mb-2 block">Tags</label>
              <div className="flex flex-wrap gap-2">
                {document.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Notes Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Observações</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-slate-700">{document.notes}</p>
              </div>
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm">
              + Adicionar nova observação
            </button>
          </div>

          {/* History */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Histórico de Atividades</h2>
            <div className="space-y-4">
              {history.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    {index < history.length - 1 && <div className="w-0.5 h-full bg-slate-200 mt-2"></div>}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-1">
                      <p className="font-medium text-slate-900">{item.action}</p>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{item.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <User className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{item.user}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Preview Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Pré-visualização</h3>
            <div className="aspect-[3/4] bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
              <FileText className="w-16 h-16 text-slate-400" />
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors">
              Abrir Visualização Completa
            </button>
          </div>

          {/* Alert Card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6">
            <div className="flex items-start gap-3 mb-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Alerta de Vencimento</h3>
                <p className="text-sm text-slate-700">
                  Este documento vence em{" "}
                  {Math.ceil(
                    (new Date(document.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                  )}{" "}
                  dias
                </p>
              </div>
            </div>
            <button className="w-full px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors text-sm">
              Configurar Lembrete
            </button>
          </div>

          {/* Related Documents */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Documentos Relacionados</h3>
            <div className="space-y-3">
              {relatedDocuments.map((doc) => (
                <Link
                  key={doc.id}
                  to={`/dashboard/documents/${doc.id}`}
                  className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {doc.name}
                    </p>
                    <p className="text-xs text-slate-500">{doc.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
