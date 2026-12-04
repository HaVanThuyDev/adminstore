import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../store/authContext';
import { orderService } from '../../services/orderService';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Badge } from '../../components/common/Badge';
import {
  Mail,
  Phone,
  Building,
  ShoppingBag,
  LogOut,
  Calendar,
  Edit3,
  ChevronRight,
} from 'lucide-react';

export const AccountPage: React.FC = () => {
  const { user, isAuthenticated, logoutDemo, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.fullName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editCompany, setEditCompany] = useState(user?.company || '');

  const orders = orderService.getAll();

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4 text-white">
        <h2 className="text-xl font-semibold text-white">Bạn chưa đăng nhập</h2>
        <p className="text-xs text-zinc-400">
          Vui lòng đăng nhập hoặc chọn chế độ khách hàng thử nghiệm để vào trang tài khoản.
        </p>
        <Button variant="primary" onClick={() => navigate('/login')}>
          Đến trang đăng nhập
        </Button>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: editName,
      phone: editPhone,
      company: editCompany,
    });
    setIsEditing(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DEMO_COMPLETED':
        return <Badge variant="success" size="sm">Đã duyệt (Demo)</Badge>;
      case 'DEMO_PROCESSING':
        return <Badge variant="accent" size="sm">Đang xử lý (Demo)</Badge>;
      case 'DEMO_CANCELLED':
        return <Badge variant="warning" size="sm">Đã hủy (Demo)</Badge>;
      default:
        return <Badge variant="neutral" size="sm">Chờ duyệt (DEMO_PENDING)</Badge>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-white">
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium">Tài khoản & Đơn hàng</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <h1 className="text-3xl font-semibold text-white">Hồ sơ khách hàng Demo</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Quản lý thông tin doanh nghiệp và theo dõi lịch sử đơn đặt hàng thử nghiệm.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            logoutDemo();
            navigate('/');
          }}
          icon={<LogOut className="w-4 h-4" />}
        >
          Đăng xuất
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 refraction-card rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#6CE5FF] to-sky-500 p-0.5">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={user.fullName}
                className="w-full h-full object-cover rounded-[14px]"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">{user.fullName}</h3>
              <span className="text-[11px] text-[#6CE5FF] font-semibold uppercase">{user.role}</span>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="space-y-3 pt-2">
              <Input
                label="Họ tên"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <Input
                label="Số điện thoại"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
              />
              <Input
                label="Công ty"
                value={editCompany}
                onChange={(e) => setEditCompany(e.target.value)}
              />
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="primary" type="submit" fullWidth>
                  Lưu
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  type="button"
                  fullWidth
                  onClick={() => setIsEditing(false)}
                >
                  Hủy
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-3 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-500" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-500" />
                <span>{user.phone || 'Chưa cập nhật'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-zinc-500" />
                <span>{user.company || 'Doanh nghiệp thử nghiệm'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-zinc-500" />
                <span>Ngày tham gia: {user.joinedDate}</span>
              </div>

              <div className="pt-3 border-t border-white/[0.08]">
                <Button
                  size="sm"
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setEditName(user.fullName);
                    setEditPhone(user.phone);
                    setEditCompany(user.company || '');
                    setIsEditing(true);
                  }}
                  icon={<Edit3 className="w-3.5 h-3.5" />}
                >
                  Chỉnh sửa thông tin
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 refraction-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#6CE5FF]" />
              <h3 className="text-lg font-semibold text-white">Lịch sử đơn hàng thử nghiệm ({orders.length})</h3>
            </div>
            <Link to="/products" className="text-xs text-[#6CE5FF] font-medium hover:underline">
              + Đặt giải pháp mới
            </Link>
          </div>

          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="py-12 text-center text-xs text-zinc-500">
                Bạn chưa có đơn hàng demo nào. Hãy thử chọn sản phẩm và thanh toán để xem dữ liệu tại đây.
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white text-xs">{ord.id}</span>
                      <span className="text-[11px] text-zinc-500">• {new Date(ord.createdAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <div>{getStatusBadge(ord.status)}</div>
                  </div>

                  <div className="space-y-1 text-xs">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-zinc-300">
                        <span>{it.productName} (x{it.quantity})</span>
                        <span className="font-mono font-medium">
                          {it.price > 0 ? `${(it.price * it.quantity).toLocaleString('vi-VN')} đ` : 'Báo giá'}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-white/[0.08] text-xs">
                    <span className="text-zinc-400">Tổng thanh toán:</span>
                    <span className="font-bold text-[#6CE5FF] text-sm">{ord.total.toLocaleString('vi-VN')} đ</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
