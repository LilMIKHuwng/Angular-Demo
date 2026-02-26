import { Injectable } from '@angular/core';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop Dell Inspiron 15',
      price: 15000000,
      description:
        'Laptop Dell Inspiron 15 với cấu hình mạnh mẽ, màn hình 15.6 inch Full HD, bộ xử lý Intel Core i5 thế hệ 11, RAM 8GB, SSD 512GB. Phù hợp cho công việc văn phòng và giải trí.',
      image:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Điện thoại Samsung Galaxy S23',
      price: 18000000,
      description:
        'Điện thoại Samsung Galaxy S23 với camera 50MP, màn hình Dynamic AMOLED 2X 6.1 inch, chip Snapdragon 8 Gen 2, RAM 8GB, bộ nhớ 128GB. Thiết kế sang trọng và hiệu năng vượt trội.',
      image:
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Tai nghe Sony WH-1000XM5',
      price: 8000000,
      description:
        'Tai nghe chống ồn Sony WH-1000XM5 với công nghệ chống ồn chủ động hàng đầu, thời lượng pin lên đến 30 giờ, âm thanh chất lượng cao, và khả năng kết nối Bluetooth 5.2.',
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Bàn phím Logitech MX Keys',
      price: 3500000,
      description:
        'Bàn phím cơ Logitech MX Keys với thiết kế đa thiết bị, kết nối Bluetooth và USB, đèn nền tự điều chỉnh, và thời lượng pin lên đến 5 tháng. Hoàn hảo cho công việc và gaming.',
      image:
        'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
    },
    {
      id: 5,
      name: 'Chuột Logitech MX Master 3',
      price: 2500000,
      description:
        'Chuột Logitech MX Master 3 với thiết kế ergonomic, cuộn điện từ, kết nối đa thiết bị, và thời lượng pin lên đến 70 ngày. Công cụ hoàn hảo cho người dùng chuyên nghiệp.',
      image:
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop',
    },
    {
      id: 6,
      name: 'Màn hình LG 27UK650-W',
      price: 7000000,
      description:
        'Màn hình LG 27UK650-W 4K UHD 27 inch với công nghệ IPS, độ sáng 350 nits, hỗ trợ HDR10, và cổng kết nối đa dạng. Lý tưởng cho chỉnh sửa ảnh và video.',
      image:
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop',
    },
  ];

  constructor() {}

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
