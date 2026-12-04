import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { initialProjects } from '../../data/initialProjects';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium">Dự án tiêu biểu</span>
      </div>

      <SectionHeading
        eyebrow="Case Studies & Triển khai"
        title="Các dự án chuyển đổi số thành công."
        description="Khám phá các case study thực tế thể hiện năng lực giải quyết bài toán nghiệp vụ phức tạp của 2HT Information Technology."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => navigate(`/projects/${project.slug}`)}
            className="rounded-[24px] refraction-card refraction-sheen overflow-hidden cursor-pointer group flex flex-col"
          >
            <div className="h-56 overflow-hidden relative bg-black">
              <img
                src={project.featuredImage}
                alt={project.title}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-black/25 to-transparent" />
              <span className="absolute top-4 left-4 text-xs font-medium bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[#6CE5FF] border border-white/15">
                {project.industry}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-mono text-zinc-500 block mb-1">
                  Năm {project.completionYear} • {project.clientType}
                </span>
                <h3 className="text-lg font-semibold text-white group-hover:text-[#6CE5FF] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">{project.subtitle}</p>
                <p className="text-xs text-zinc-400 mt-3 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-300 group-hover:text-[#6CE5FF] font-medium transition-colors">
                <span>Xem case study đầy đủ</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
