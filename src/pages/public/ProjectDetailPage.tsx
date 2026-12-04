import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { initialProjects } from '../../data/initialProjects';
import { Button } from '../../components/common/Button';
import { ChevronRight, CheckCircle2, Calendar, Building } from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const project = initialProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 text-white">
        <h2 className="text-2xl font-semibold text-white">Không tìm thấy dự án</h2>
        <Button variant="primary" onClick={() => navigate('/projects')}>
          Quay lại danh sách dự án
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <Link to="/projects" className="hover:text-[#6CE5FF] transition-colors">
          Dự án
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium truncate">{project.title}</span>
      </div>

      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs font-semibold text-[#6CE5FF] uppercase tracking-wider bg-[#6CE5FF]/10 px-3 py-1 rounded-full border border-[#6CE5FF]/25 inline-block">
          {project.industry}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
          {project.title}
        </h1>
        <p className="text-lg text-zinc-400 font-normal">{project.subtitle}</p>

        <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-zinc-400 border-t border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-[#6CE5FF]" />
            <span>Khách hàng: <strong className="text-white">{project.clientType}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#6CE5FF]" />
            <span>Năm hoàn thành: <strong className="text-white">{project.completionYear}</strong></span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="rounded-[28px] overflow-hidden border border-white/[0.12] shadow-2xl h-80 sm:h-96 bg-black">
        <img
          src={project.featuredImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {project.metrics.map((m, i) => (
          <div key={i} className="p-5 rounded-2xl refraction-card text-center">
            <div className="text-2xl sm:text-3xl font-bold text-[#6CE5FF]">{m.value}</div>
            <div className="text-xs text-zinc-400 mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Deep-dive Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Thách thức đặt ra</h2>
            <p className="refraction-card p-5 rounded-2xl text-zinc-300">
              {project.challenge}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">2. Giải pháp công nghệ từ 2HT</h2>
            <p className="refraction-card p-5 rounded-2xl text-zinc-300">
              {project.solution}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">3. Kết quả đo lường thực tế</h2>
            <div className="space-y-2">
              {project.result.map((r, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl refraction-card space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
              Công nghệ ứng dụng
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-[#6CE5FF]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-3">
              <span className="text-xs text-zinc-400 block">Bạn có bài toán tương tự?</span>
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => navigate('/contact')}
              >
                Liên hệ tư vấn giải pháp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
