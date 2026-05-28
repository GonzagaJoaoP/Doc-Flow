import { Link } from "react-router";
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Calendar,
  ArrowRight,
  Download,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const statsData = [
  { name: "Jan", documents: 45 },
  { name: "Fev", documents: 52 },
  { name: "Mar", documents: 48 },
  { name: "Abr", documents: 61 },
  { name: "Mai", documents: 55 },
  { name: "Jun", documents: 67 },
];

const activityData = [
  { name: "Seg", activity: 12 },
  { name: "Ter", activity: 19 },
  { name: "Qua", activity: 15 },
  { name: "Qui", activity: 22 },
  { name: "Sex", activity: 18 },
  { name: "Sáb", activity: 8 },
  { name: "Dom", activity: 5 },
];

export default function DashboardHome() {
  const stats = [
    { label: "Total de Documentos", value: "328", icon: FileText, color: "blue", trend: "+12%" },
    { label: "Vencendo em 30 dias", value: "15", icon: AlertTriangle, color: "amber", trend: "-5%" },
    { label: "Documentos Ativos", value: "289", icon: CheckCircle2, color: "green", trend: "+8%" },
    { label: "Em Análise", value: "24", icon: Clock, color: "purple", trend: "+3%" },
  ];

  const recentDocuments = [
    {
      id: "1",
      name: "Contrato de Prestação de Serviços - Empresa XYZ",
      category: "Contratos",
      status: "Ativo",
      dueDate: "2026-08-15",
      urgent: false,
    },
    {
      id: "2",
      name: "Alvará de Funcionamento 2026",
      category: "Licenças",
      status: "Vencendo",
      dueDate: "2026-06-10",
      urgent: true,
    },
    {
      id: "3",
      name: "NDA - Acordo de Confidencialidade",
      category: "Contratos",
      status: "Ativo",
      dueDate: "2026-12-31",
      urgent: false,
    },
    {
      id: "4",
      name: "Certificado Digital - Empresa",
      category: "Certificados",
      status: "Vencendo",
      dueDate: "2026-06-30",
      urgent: true,
    },
    {
      id: "5",
      name: "Apólice de Seguro Empresarial",
      category: "Seguros",
      status: "Ativo",
      dueDate: "2026-11-20",
      urgent: false,
    },
  ];

  const recentActivity = [
    { action: "Upload de documento", document: "Contrato Social Atualizado", time: "5 min atrás", user: "Ana Silva" },
    { action: "Documento aprovado", document: "Alvará Sanitário", time: "1 hora atrás", user: "Carlos Santos" },
    { action: "Alerta de vencimento", document: "Certificado Digital", time: "2 horas atrás", user: "Sistema" },
    { action: "Download realizado", document: "NDA - Cliente ABC", time: "3 horas atrás", user: "Maria Costa" },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Visão geral dos seus documentos e atividades</p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  {stat.trend}
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Documents Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Documentos por Mês</h3>
              <p className="text-sm text-slate-600">Últimos 6 meses</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={statsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="documents" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Atividade Semanal</h3>
              <p className="text-sm text-slate-600">Últimos 7 dias</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="activity" stroke="#6366f1" strokeWidth={3} dot={{ fill: "#6366f1", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Documents & Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Documents */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Documentos Recentes</h3>
            <Link
              to="/dashboard/documents"
              className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
            >
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentDocuments.map((doc) => (
              <Link
                key={doc.id}
                to={`/dashboard/documents/${doc.id}`}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {doc.name}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-slate-500">{doc.category}</span>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {new Date(doc.dueDate).toLocaleDateString("pt-BR")}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      doc.status === "Ativo"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {doc.status}
                  </span>
                  {doc.urgent && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Atividades Recentes</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                  <p className="text-sm text-slate-600 truncate">{activity.document}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-slate-500">{activity.user}</p>
                    <span className="text-xs text-slate-400">•</span>
                    <p className="text-xs text-slate-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Atenção: Documentos Vencendo em Breve
            </h3>
            <p className="text-slate-700 mb-4">
              Você tem <strong>15 documentos</strong> que vencem nos próximos 30 dias. Revise e renove para evitar problemas.
            </p>
            <Link
              to="/dashboard/documents"
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
            >
              Ver Documentos Vencendo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
