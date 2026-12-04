import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { blogService } from '../../services/blogService';
import { BlogPost } from '../../types/blog';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Clock, ArrowRight, ChevronRight, Search } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogPost[]>(() => blogService.getAll());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  useEffect(() => {
    blogService.fetchAll().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setBlogs(data);
      }
    });
    const handleStorage = () => setBlogs(blogService.getAll());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const filtered = blogs.filter((b) => {
    if (selectedTag !== 'all' && !b.tags.includes(selectedTag)) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium">Góc nhìn công nghệ</span>
      </div>

      <SectionHeading
        eyebrow="2HT Insights & Engineering"
        title="Kiến thức chuyển đổi số & công nghệ."
        description="Chia sẻ kinh nghiệm thực chiến từ đội ngũ kỹ sư phần mềm và kiến trúc sư giải pháp của 2HT."
      />

      {/* Search & Tag Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 refraction-card p-4 rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm bài viết..."
            className="w-full bg-[#0D0D12] border border-white/[0.12] rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#6CE5FF]/60 transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', 'React', 'Spring Boot', 'ERP', 'SEO', 'Microservices'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedTag === t
                  ? 'bg-white text-black'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/[0.1]'
              }`}
            >
              {t === 'all' ? 'Tất cả' : t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((b) => (
          <div
            key={b.id}
            onClick={() => navigate(`/blog/${b.slug}`)}
            className="rounded-[24px] refraction-card overflow-hidden cursor-pointer group flex flex-col"
          >
            <div className="h-48 overflow-hidden relative bg-black">
              <img
                src={b.coverImage}
                alt={b.title}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 text-[10px] font-medium bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[#6CE5FF] border border-white/15">
                {b.category}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-zinc-500 mb-2">
                  <Clock className="w-3 h-3" />
                  <span>{b.readTime}</span>
                  <span>•</span>
                  <span>{b.publishedAt}</span>
                </div>
                <h3 className="text-base font-semibold text-white group-hover:text-[#6CE5FF] transition-colors line-clamp-2">
                  {b.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                  {b.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <img
                    src={b.author.avatar}
                    alt={b.author.name}
                    className="w-5 h-5 rounded-full object-cover border border-white/15"
                  />
                  <span className="truncate max-w-[120px] font-medium text-zinc-300">{b.author.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6CE5FF] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
