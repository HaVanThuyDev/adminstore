import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Product } from '../../types/product';
import { toast } from 'sonner';
import {
  Play,
  RefreshCw,
  CheckCircle,
  QrCode,
  Calculator,
  Zap,
  Sparkles,
} from 'lucide-react';

interface LiveProductDemoModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const LiveProductDemoModal: React.FC<LiveProductDemoModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [demoState, setDemoState] = useState<Record<string, any>>({});
  const [isRunning, setIsRunning] = useState(false);

  if (!product) return null;

  const handleSimulateAction = (actionName: string) => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setDemoState((prev) => ({ ...prev, [actionName]: true }));
      toast.success(`Mô phỏng thành công: ${actionName}`, {
        description: 'Dữ liệu demo đã được tính toán và đồng bộ trên giao diện.',
      });
    }, 700);
  };

  const renderInteractiveContent = () => {
    switch (product.mockupType) {
      case 'ecommerce':
        return (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/[0.1] p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#6CE5FF]" /> Mô phỏng đồng bộ tồn kho đa kênh
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Thử nghiệm cơ chế đồng bộ tức thì khi có 1 đơn hàng mới phát sinh từ TikTok Shop.
              </p>

              <div className="flex items-center justify-between p-3 bg-black/60 rounded-lg border border-white/[0.08] text-xs">
                <span className="text-zinc-300">Trạng thái sàn: Shopee (150 SKU), TikTok (150 SKU)</span>
                <span className="font-mono text-emerald-400">
                  {demoState['sync_order'] ? 'Đã đồng bộ -1 SKU' : 'Sẵn sàng'}
                </span>
              </div>

              <div className="mt-4">
                <Button
                  size="sm"
                  variant="primary"
                  isLoading={isRunning}
                  onClick={() => handleSimulateAction('sync_order')}
                  icon={<RefreshCw className="w-4 h-4" />}
                >
                  Giả lập phát sinh đơn hàng Shopee
                </Button>
              </div>
            </div>
          </div>
        );

      case 'residence':
        return (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/[0.1] p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#6CE5FF]" /> Mô phỏng sinh VietQR động & gạch nợ tự động
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Mô phỏng hóa đơn phí dịch vụ căn hộ B12-05 và nhận Webhook ngân hàng.
              </p>

              <div className="p-4 bg-black/60 rounded-lg border border-white/[0.08] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">Căn hộ B12-05 (Chủ hộ: Trần Văn Nam)</div>
                  <div className="text-zinc-400">Phí quản lý tháng 03/2026: 1,450,000 đ</div>
                  <div className="text-emerald-400 mt-1">
                    {demoState['pay_bill']
                      ? '✓ ĐÃ ĐỐI SOÁT & GẠCH NỢ QUA WEBHOOK'
                      : '• Đang chờ thanh toán'}
                  </div>
                </div>
                <div className="w-16 h-16 bg-white/[0.06] rounded flex items-center justify-center border border-white/[0.12]">
                  <QrCode className="w-10 h-10 text-[#6CE5FF]" />
                </div>
              </div>

              <div className="mt-4">
                <Button
                  size="sm"
                  variant="accent"
                  isLoading={isRunning}
                  onClick={() => handleSimulateAction('pay_bill')}
                  icon={<CheckCircle className="w-4 h-4" />}
                >
                  Mô phỏng cư dân quét mã VietQR thành công
                </Button>
              </div>
            </div>
          </div>
        );

      case 'hrm':
        return (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/[0.1] p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-[#6CE5FF]" /> Mô phỏng chấm công FaceID & tự động tính lương
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Kiểm tra logic tính công chuẩn xác kèm phụ cấp và giảm trừ gia cảnh.
              </p>

              <div className="p-3 bg-black/60 rounded-lg border border-white/[0.08] text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Nhân viên: Nguyễn Thị Ánh (Khối Kỹ thuật)</span>
                  <span className="text-emerald-400">Công: 22/22 Ngày</span>
                </div>
                <div className="flex justify-between font-mono font-bold text-white pt-1 border-t border-white/[0.08]">
                  <span>Lương thực nhận (Net):</span>
                  <span className="text-[#6CE5FF]">24,850,000 đ</span>
                </div>
              </div>

              <div className="mt-4">
                <Button
                  size="sm"
                  variant="primary"
                  isLoading={isRunning}
                  onClick={() => handleSimulateAction('calc_salary')}
                  icon={<Play className="w-4 h-4" />}
                >
                  Tạo và gửi phiếu lương bảo mật qua email
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <div className="bg-white/[0.03] border border-white/[0.1] p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6CE5FF]" /> Trải nghiệm môi trường Sandbox {product.name}
              </h4>
              <p className="text-xs text-zinc-400 mb-4">
                Hệ thống đang hoạt động trong môi trường Demo trực tiếp trên trình duyệt. Bạn có thể kiểm tra luồng phân quyền và xuất báo cáo.
              </p>

              <div className="p-3 bg-black/60 rounded-lg border border-white/[0.08] text-xs">
                <div className="text-zinc-300">Công nghệ vận hành: {product.techStack.join(' • ')}</div>
                <div className="text-emerald-400 font-mono mt-1">✓ Đã tải dữ liệu mẫu thành công</div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  isLoading={isRunning}
                  onClick={() => handleSimulateAction('sandbox_run')}
                  icon={<Play className="w-4 h-4" />}
                >
                  Chạy kịch bản kiểm thử quy trình
                </Button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span>Trải nghiệm Live Demo: {product.name}</span>
          <span className="text-xs bg-[#6CE5FF]/15 text-[#6CE5FF] border border-[#6CE5FF]/30 px-2.5 py-0.5 rounded-full font-normal">
            Sandbox
          </span>
        </div>
      }
      subtitle="Bản demo tương tác trực tiếp chạy trên frontend để khách hàng trải nghiệm nghiệp vụ."
      maxWidth="xl"
    >
      <div className="space-y-4">
        {renderInteractiveContent()}

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-zinc-400">
            Cần triển khai bản đầy đủ với database thực tế cho doanh nghiệp?
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              onClose();
              window.location.href = '/contact';
            }}
          >
            Đăng ký tư vấn chuyên sâu
          </Button>
        </div>
      </div>
    </Modal>
  );
};
