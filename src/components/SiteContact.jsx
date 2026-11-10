import React from 'react';
import { Building2, Globe, Mail, MessageCircle, Phone, ThumbsUp } from 'lucide-react';

/*
  KHỐI LIÊN HỆ Ở CHÂN TRANG.

  Thông tin chép đúng khối "Liên hệ" trên pmarcom.com (đối chiếu ngày
  2026-10-23), kể cả link Fanpage lấy từ chính trang đó. Đổi thông tin công
  ty thì sửa ở đây — đây là nguồn duy nhất trong ứng dụng.

  Số điện thoại có hai lối: gọi thẳng (tel:) và nhắn Zalo — cùng số Zalo mà
  màn nhập mã kích hoạt và màn khoá chuyên đề đang dùng.
*/
const COMPANY = 'Truyền Thông Sự Kiện P Marcom';

const CONTACTS = [
  { icon: Phone, label: 'Hotline', value: '0981 813 357', href: 'tel:0981813357' },
  { icon: MessageCircle, label: 'Zalo', value: '0981 813 357', href: 'https://zalo.me/0981813357', external: true },
  { icon: Mail, label: 'Email', value: 'phong.le@pmarcom.com', href: 'mailto:phong.le@pmarcom.com' },
  { icon: Globe, label: 'Website', value: 'pmarcom.com', href: 'https://www.pmarcom.com/', external: true },
  { icon: ThumbsUp, label: 'Fanpage', value: 'P Marcom', href: 'https://www.facebook.com/P.marcomvn/', external: true },
  { icon: Building2, label: 'MST', value: '0318285212' },
];

export default function SiteContact() {
  return (
    <section className="site-contact" aria-labelledby="site-contact-title">
      <div className="site-contact-head">
        <span className="site-contact-icon"><Phone className="w-5 h-5" /></span>
        <div>
          <p id="site-contact-title" className="site-contact-eyebrow">Liên hệ</p>
          <p className="site-contact-company">{COMPANY}</p>
        </div>
      </div>

      <ul className="site-contact-list">
        {CONTACTS.map(({ icon: Icon, label, value, href, external }) => {
          const body = (
            <>
              <Icon className="w-4 h-4" />
              <span className="site-contact-label">{label}</span>
              <span className="site-contact-value">{value}</span>
            </>
          );
          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {body}
                </a>
              ) : (
                <div>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
