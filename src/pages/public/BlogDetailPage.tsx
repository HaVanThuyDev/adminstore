import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogService } from '../../services/blogService';
import { BlogPost } from '../../types/blog';
import { Button } from '../../components/common/Button';
import { ChevronRight, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { toast } from 'sonner';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [blog, setBlog] = useState<BlogPost | undefined>(() => (slug ? blogService.getBySlug(slug) : undefined));

  useEffect(() => {
    if (!slug) return;
    blogService.fetchAll().then((list) => {
      const found = list.find((b) => b.slug === slug);
      if (found) setBlog(found);
    });
  }, [slug]);

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 text-white">
        <h2 className="text-2xl font-semibold text-white">Không tìm thấy bài viết</h2>
        <Button variant="primary" onClick={() => navigate('/blog')}>
          Quay lại danh sách bài viết
        </Button>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Đã sao chép liên kết bài viết!');
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10 text-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <Link to="/blog" className="hover:text-[#6CE5FF] transition-colors">
          Blog
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium truncate">{blog.title}</span>
      </div>

      <div className="space-y-4">
        <span className="text-xs font-semibold text-[#6CE5FF] uppercase tracking-wider bg-[#6CE5FF]/10 px-3 py-1 rounded-full border border-[#6CE5FF]/25 inline-block">
          {blog.category}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
          {blog.title}
        </h1>

        <div className="flex items-center justify-between border-y border-white/[0.08] py-4 text-xs text-zinc-400">
          <div className="flex items-center gap-3">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-10 h-10 rounded-full object-cover border border-white/15"
            />
            <div>
              <div className="font-semibold text-white text-sm">{blog.author.name}</div>
              <div>{blog.author.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#6CE5FF]" />
              <span>{blog.readTime}</span>
            </div>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-zinc-300 hover:text-black hover:bg-white transition-all"
              title="Chia sẻ"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] overflow-hidden border border-white/[0.12] shadow-2xl h-80 sm:h-96 bg-black">
        <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-invert max-w-none text-zinc-300 space-y-6 leading-relaxed text-base">
        {blog.content.split('\n\n').map((paragraph, index) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={index} className="text-xl font-semibold text-white pt-4">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          if (paragraph.startsWith('- ')) {
            const listItems = paragraph.split('\n');
            return (
              <ul key={index} className="space-y-2 list-disc pl-5 text-zinc-300">
                {listItems.map((item, i) => (
                  <li key={i}>{item.replace('- ', '')}</li>
                ))}
              </ul>
            );
          }
          return <p key={index}>{paragraph}</p>;
        })}
      </div>

      <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500 font-semibold">Chủ đề:</span>
          {blog.tags.map((t) => (
            <span
              key={t}
              className="text-xs bg-white/[0.05] border border-white/[0.1] text-zinc-300 px-3 py-1 rounded-full"
            >
              #{t}
            </span>
          ))}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/blog')}
          icon={<ArrowLeft className="w-4 h-4" />}
        >
          Quay lại danh sách bài viết
        </Button>
      </div>
    </article>
  );
};
