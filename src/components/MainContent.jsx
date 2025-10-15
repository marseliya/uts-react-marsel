import React, { useState, useEffect } from 'react';
import { Heart, Info, MessageCircle, Plus, Star, Battery, Camera, Cpu } from 'lucide-react';

const MainContent = ({ addToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [currentSlide, setCurrentSlide] = useState(0);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');

  const phoneData = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      category: "Flagship",
      brand: "Apple",
      price: 18999000,
      image: "https://images-cdn.ubuy.co.id/65c9809c76c8e0726937b1a2-restored-apple-iphone-15-pro-max-256gb.jpg",
      description: "iPhone 15 Pro dengan titanium aerospace-grade, chip A17 Pro, dan kamera pro terbaik.",
      specs: {
        display: "6.7″ Super Retina XDR OLED",
        chip: "Apple A17 Pro (3nm)",
        camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto (5x optical zoom)",
        battery: "4441 mAh, Fast Charging 20W",
        storage: "128GB/256GB/512GB/1TB",
        ram: "8GB",
        os: "iOS 17",
        connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3",
        features: "Dynamic Island, Face ID, USB-C, Titanium design"
      }
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      category: "Flagship",
      brand: "Samsung",
      price: 19999000,
      image: "https://indodana-web.imgix.net/assets/samsung-galaxy-s24-ultra-thumbnail-titanium-gray.png?auto=compress",
      description: "Galaxy S24 Ultra dengan S Pen, kamera 200MP, dan AI Galaxy terintegrasi.",
      specs: {
        display: "6.8″ Dynamic AMOLED 2X (120Hz)",
        chip: "Snapdragon 8 Gen 3 for Galaxy",
        camera: "200MP Main + 50MP Periscope (5x) + 12MP Ultra Wide + 10MP Telephoto (3x)",
        battery: "5000 mAh, Fast Charging 45W",
        storage: "256GB/512GB/1TB",
        ram: "12GB",
        os: "Android 14 (One UI 6.1)",
        connectivity: "5G, Wi-Fi 7, Bluetooth 5.3",
        features: "S Pen, Galaxy AI, Titanium frame, Corning Gorilla Armor"
      }
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      category: "Flagship",
      brand: "Google",
      price: 14999000,
      image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Pixel_Portfolio_Bay_Hazel_vZb6KiW.width-1300.jpg",
      description: "Pixel 8 Pro dengan Tensor G3, kamera terbaik, dan 7 tahun update Android.",
      specs: {
        display: "6.7″ LTPO OLED (120Hz)",
        chip: "Google Tensor G3",
        camera: "50MP Main + 48MP Ultra Wide + 48MP Telephoto (5x optical zoom)",
        battery: "5050 mAh, Fast Charging 30W",
        storage: "128GB/256GB/512GB",
        ram: "12GB",
        os: "Android 14",
        connectivity: "5G, Wi-Fi 7, Bluetooth 5.3",
        features: "Google AI, Magic Editor, Thermometer sensor, 7 years OS updates"
      }
    },
    {
      id: 4,
      name: "Xiaomi 14 Pro",
      category: "Flagship",
      brand: "Xiaomi",
      price: 12999000,
      image: "https://sc04.alicdn.com/kf/H49058ec2f14047899bbffaa301b36cd3e.jpg",
      description: "Xiaomi 14 Pro dengan Snapdragon 8 Gen 3 dan kamera Leica.",
      specs: {
        display: "6.73″ LTPO AMOLED (120Hz)",
        chip: "Snapdragon 8 Gen 3",
        camera: "50MP Leica Main + 50MP Ultra Wide + 50MP Telephoto",
        battery: "4880 mAh, HyperCharge 120W",
        storage: "256GB/512GB/1TB",
        ram: "12GB/16GB",
        os: "Android 14 (HyperOS)",
        connectivity: "5G, Wi-Fi 7, Bluetooth 5.4",
        features: "Leica photography, Quad-curved display, IP68 rating"
      }
    },
    {
      id: 5,
      name: "OnePlus 12",
      category: "Flagship",
      brand: "OnePlus",
      price: 11999000,
      image: "https://thumb.viva.id/vivagadget/665x374/2023/12/07/6570f85a5008d-oneplus12_.jpg",
      description: "OnePlus 12 dengan performa maksimal dan charging super cepat.",
      specs: {
        display: "6.82″ LTPO AMOLED (120Hz)",
        chip: "Snapdragon 8 Gen 3",
        camera: "50MP Main + 48MP Ultra Wide + 64MP Periscope (3x optical)",
        battery: "5400 mAh, SuperVOOC 100W",
        storage: "256GB/512GB",
        ram: "12GB/16GB",
        os: "Android 14 (OxygenOS 14)",
        connectivity: "5G, Wi-Fi 7, Bluetooth 5.4",
        features: "Alert Slider, Hasselblad camera, OxygenOS, IP65 rating"
      }
    },
    {
      id: 6,
      name: "iPhone 14",
      category: "Premium",
      brand: "Apple",
      price: 12999000,
      image: "https://images-cdn.ubuy.co.id/656215462b90e6315141882d-restored-apple-iphone-14-pro-max-256gb.jpg",
      description: "iPhone 14 dengan chip A15 Bionic dan baterai tahan lama.",
      specs: {
        display: "6.1″ Super Retina XDR OLED",
        chip: "Apple A15 Bionic",
        camera: "12MP Main + 12MP Ultra Wide",
        battery: "3279 mAh, Fast Charging 20W",
        storage: "128GB/256GB/512GB",
        ram: "6GB",
        os: "iOS 16",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
        features: "Ceramic Shield, Photonic Engine, Emergency SOS via satellite"
      }
    },
    {
      id: 7,
      name: "Samsung Galaxy A54",
      category: "Mid-range",
      brand: "Samsung",
      price: 5999000,
      image: "https://images.samsung.com/is/image/samsung/p6pim/id/sm-a546elvcxid/gallery/id-galaxy-a54-5g-sm-a546-sm-a546elvcxid-535684182?$684_547_PNG$",
      description: "Galaxy A54 dengan kamera OIS dan layar Super AMOLED.",
      specs: {
        display: "6.4″ Super AMOLED (120Hz)",
        chip: "Exynos 1380",
        camera: "50MP Main OIS + 12MP Ultra Wide + 5MP Macro",
        battery: "5000 mAh, Fast Charging 25W",
        storage: "128GB/256GB",
        ram: "6GB/8GB",
        os: "Android 13 (One UI 5.1)",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
        features: "IP67 rating, Stereo speakers, MicroSD slot"
      }
    },
    {
      id: 8,
      name: "Google Pixel 7a",
      category: "Mid-range",
      brand: "Google",
      price: 6999000,
      image: "https://www.comparedial.com/resized_images/post_images/Google%20Pixel%207%20render.7c9e0.format_webp_width_1540.png",
      description: "Pixel 7a dengan kualitas kamera flagship di harga mid-range.",
      specs: {
        display: "6.1″ OLED (90Hz)",
        chip: "Google Tensor G2",
        camera: "64MP Main + 13MP Ultra Wide",
        battery: "4385 mAh, Fast Charging 18W",
        storage: "128GB",
        ram: "8GB",
        os: "Android 13",
        connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3",
        features: "Google AI features, Titan M2 security, Wireless charging"
      }
    },
    {
      id: 9,
      name: "Xiaomi Redmi Note 13",
      category: "Budget",
      brand: "Xiaomi",
      price: 3499000,
      image: "https://media.dinomarket.com/docs/imgTD/2024-10/DM_668EC045D5B5D8C3C21A5B838EE7F1C5_071024171004_xl.jpg",
      description: "Redmi Note 13 dengan performa solid dan baterai besar.",
      specs: {
        display: "6.67″ AMOLED (120Hz)",
        chip: "Snapdragon 685",
        camera: "108MP Main + 8MP Ultra Wide + 2MP Macro",
        battery: "5000 mAh, Fast Charging 33W",
        storage: "128GB/256GB",
        ram: "6GB/8GB",
        os: "Android 13 (MIUI 14)",
        connectivity: "4G, Wi-Fi 5, Bluetooth 5.0",
        features: "Stereo speakers, IP53 rating, MicroSD slot"
      }
    },
    {
      id: 10,
      name: "Realme 11 Pro+",
      category: "Mid-range",
      brand: "Realme",
      price: 5499000,
      image: "https://cdn1.katadata.co.id/media/images/thumb/2023/07/18/Realme_meluncurkan_realme_11_Pro_Series-2023_07_18-20_14_12_c848669717c7ff7e9fed05999be856f1_960x640_thumb.png",
      description: "Realme 11 Pro+ dengan kamera 200MP dan desain premium.",
      specs: {
        display: "6.7″ AMOLED (120Hz)",
        chip: "MediaTek Dimensity 7050",
        camera: "200MP Main OIS + 8MP Ultra Wide + 2MP Macro",
        battery: "5000 mAh, Fast Charging 100W",
        storage: "256GB/512GB",
        ram: "8GB/12GB",
        os: "Android 13 (Realme UI 4.0)",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.2",
        features: "In-display fingerprint, Stereo speakers, Vegan leather back"
      }
    },
    {
      id: 11,
      name: "Vivo V29",
      category: "Mid-range",
      brand: "Vivo",
      price: 6499000,
      image: "https://static.promediateknologi.id/crop/170x0:1706x945/0x0/webp/photo/p2/23/2023/11/11/Vivo-V29e-masuk-jajaran-mid-range-dengan-layar-lengkung-di-tepian-namun-dibekali-kamera-selfie-50MP-yang-dilengkapi-dengan-Eye-AF-1193237909-1973454731.jpg",
      description: "Vivo V29 dengan kamera selfie terbaik dan desain elegan.",
      specs: {
        display: "6.78″ AMOLED (120Hz)",
        chip: "Snapdragon 778G",
        camera: "50MP Main OIS + 8MP Ultra Wide + 2MP Bokeh",
        battery: "4600 mAh, Fast Charging 80W",
        storage: "256GB",
        ram: "8GB/12GB",
        os: "Android 13 (Funtouch OS 13)",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.2",
        features: "Aura Light portrait, Slim design, In-display fingerprint"
      }
    },
    {
      id: 12,
      name: "Oppo Reno 10",
      category: "Mid-range",
      brand: "Oppo",
      price: 5999000,
      image: "https://image.oppo.com/content/dam/oppo/id/mkt/events/reno10-series-launch/home/v1/assets/m/kv-banner-pre-order.jpg",
      description: "Oppo Reno 10 dengan zoom periskop dan performa gaming.",
      specs: {
        display: "6.7″ AMOLED (120Hz)",
        chip: "MediaTek Dimensity 7050",
        camera: "64MP Main + 32MP Telephoto (2x) + 8MP Ultra Wide",
        battery: "5000 mAh, Fast Charging 67W",
        storage: "256GB",
        ram: "8GB/12GB",
        os: "Android 13 (ColorOS 13.1)",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
        features: "Periscope telephoto, Ultra-slim design, ColorOS features"
      }
    },
    {
      id: 13,
      name: "Nothing Phone 2",
      category: "Premium",
      brand: "Nothing",
      price: 8999000,
      image: "https://cdn.kalvo.com/uploads/img/gallery/53471-nothing-phone-2-2.jpg",
      description: "Nothing Phone 2 dengan Glyph Interface dan desain transparan.",
      specs: {
        display: "6.7″ LTPO OLED (120Hz)",
        chip: "Snapdragon 8+ Gen 1",
        camera: "50MP Main + 50MP Ultra Wide",
        battery: "4700 mAh, Fast Charging 45W",
        storage: "128GB/256GB/512GB",
        ram: "8GB/12GB",
        os: "Android 13 (Nothing OS 2.0)",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
        features: "Glyph Interface, Transparent design, Nothing OS"
      }
    },
    {
      id: 14,
      name: "Asus ROG Phone 8",
      category: "Gaming",
      brand: "Asus",
      price: 15999000,
      image: "https://static.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/p2/108/2024/02/07/Screenshot-387-1259752814.png",
      description: "ROG Phone 8 untuk gaming mobile dengan cooling system advanced.",
      specs: {
        display: "6.78″ AMOLED (165Hz)",
        chip: "Snapdragon 8 Gen 3",
        camera: "50MP Main + 13MP Ultra Wide + 5MP Macro",
        battery: "5500 mAh, HyperCharge 65W",
        storage: "256GB/512GB/1TB",
        ram: "16GB/24GB",
        os: "Android 14 (ROG UI)",
        connectivity: "5G, Wi-Fi 7, Bluetooth 5.3",
        features: "AirTrigger buttons, GameCool 8, Aura RGB lighting, IP68 rating"
      }
    },
    {
      id: 15,
      name: "Sony Xperia 1 V",
      category: "Flagship",
      brand: "Sony",
      price: 17999000,
      image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/102/MTA-106737850/oem_solid_tpu_case_sony_xperia_1_v_-_casing_black_original_full01_ty4wg7r9.jpg",
      description: "Xperia 1 V dengan teknologi kamera Alpha untuk profesional.",
      specs: {
        display: "6.5″ 4K HDR OLED (120Hz)",
        chip: "Snapdragon 8 Gen 2",
        camera: "52MP Main + 12MP Ultra Wide + 12MP Telephoto",
        battery: "5000 mAh, Fast Charging 30W",
        storage: "256GB/512GB",
        ram: "12GB",
        os: "Android 13",
        connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3",
        features: "4K 120fps recording, 3.5mm jack, MicroSD slot, IP68 rating"
      }
    }
  ];


  // Helper functions untuk format spesifikasi
  const getMainCamera = (cameraSpec) => {
    if (!cameraSpec) return '48MP';
    const mainCam = cameraSpec.split('+')[0]?.trim();
    const mpMatch = mainCam.match(/(\d+)MP/);
    return mpMatch ? `${mpMatch[1]}MP` : '48MP';
  };

  const getBatteryCapacity = (batterySpec) => {
    if (!batterySpec) return '5000 mAh';
    const capacityMatch = batterySpec.match(/(\d+)\s*mAh/);
    return capacityMatch ? `${capacityMatch[1]} mAh` : '5000 mAh';
  };

  // Auto slide untuk product slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % phoneData.slice(0, 5).length);
    }, 4000);

    return () => clearInterval(interval);
  }, [phoneData.length]);

  const toggleFavorite = (phoneId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(phoneId)) {
        newFavorites.delete(phoneId);
      } else {
        newFavorites.add(phoneId);
      }
      return newFavorites;
    });
  };

  const handleInfoClick = (product) => {
    setSelectedProduct(product);
    setShowInfoModal(true);
  };

  const handleCommentClick = (product) => {
    setSelectedProduct(product);
    setShowCommentModal(true);
  };

  const handleAddComment = () => {
    if (newComment.trim() && selectedProduct) {
      const comment = {
        id: Date.now(),
        text: newComment,
        date: new Date().toLocaleDateString('id-ID'),
        productId: selectedProduct.id
      };

      setComments(prev => ({
        ...prev,
        [selectedProduct.id]: [...(prev[selectedProduct.id] || []), comment]
      }));

      setNewComment('');
    }
  };

  const closeModals = () => {
    setShowInfoModal(false);
    setShowCommentModal(false);
    setSelectedProduct(null);
    setNewComment('');
  };

  // Enhanced Product Card Component
  const ProductCard = ({ 
    phone, 
    isFavorite, 
    onToggleFavorite, 
    onInfoClick, 
    onCommentClick, 
    onAddToCart 
  }) => {
    const [showHover, setShowHover] = useState(false);

    const handleMouseEnter = () => {
      setShowHover(true);
    };

    const handleMouseLeave = () => {
      setShowHover(false);
    };

    return (
      <div 
        className="product-card"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="product-image">
          <img 
            src={phone.image} 
            alt={phone.name} 
          />
          {showHover && (
            <div className="hover-overlay">
              <div className="hover-content">
                <div className="hover-header">
                  <h4>{phone.name}</h4>
                  <div className="hover-rating">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} size={12} fill="#ffd700" color="#ffd700" />
                    ))}
                    <span className="hover-rating-text">4.8</span>
                  </div>
                </div>
                <p className="hover-brand">{phone.brand}</p>
                
                <div className="hover-quick-specs">
                  <div className="hover-spec-item">
                    <Camera size={12} />
                    <span>{getMainCamera(phone.specs?.camera)}</span>
                  </div>
                  <div className="hover-spec-item">
                    <Battery size={12} />
                    <span>{getBatteryCapacity(phone.specs?.battery)}</span>
                  </div>
                  <div className="hover-spec-item">
                    <Cpu size={12} />
                    <span>{phone.specs?.ram || '8GB RAM'}</span>
                  </div>
                </div>
                
                <p className="hover-price">Rp {phone.price.toLocaleString('id-ID')}</p>
                
                <div className="hover-actions">
                  <button 
                    className="hover-detail-btn"
                    onClick={onInfoClick}
                  >
                    Lihat Detail
                  </button>
                  <button 
                    className="hover-quick-cart-btn"
                    onClick={onAddToCart}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="product-info">
          <h3>{phone.name}</h3>
          <p className="product-brand">{phone.brand}</p>
          <p className="product-category">{phone.category}</p>
          <p className="product-price">Rp {phone.price.toLocaleString('id-ID')}</p>
        </div>
        
        <div className="product-actions">
          <button 
            className={`action-btn ${isFavorite ? 'favorite-active' : ''}`}
            onClick={onToggleFavorite}
          >
            <Heart 
              size={18} 
              fill={isFavorite ? "#ff4757" : "none"} 
              color={isFavorite ? "#ff4757" : "#64748b"}
            />
          </button>
          <button className="action-btn" onClick={onInfoClick}>
            <Info size={18} color="#64748b" />
          </button>
          <button className="action-btn" onClick={onCommentClick}>
            <MessageCircle size={18} color="#64748b" />
          </button>
          <button className="action-btn add-cart" onClick={onAddToCart}>
            <Plus size={18} color="white" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <main className="main-content">
      {/* Product Slider Section */}
      <section className="product-slider">
        <div className="slider-container">
          {phoneData.slice(0, 5).map((phone, index) => (
            <div
              key={phone.id}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={phone.image} alt={phone.name} />
              <div className="slide-content">
                <div className="slide-text">
                  <h2>{phone.name}</h2>
                  <p className="slide-brand">{phone.brand}</p>
                  <p className="slide-description">{phone.description}</p>
                  <span className="price">Rp {phone.price.toLocaleString('id-ID')}</span>
                  <button className="slide-btn" onClick={() => handleInfoClick(phone)}>
                    Beli Sekarang
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="slider-dots">
          {phoneData.slice(0, 5).map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="product-grid" id="products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Produk Terbaru</h2>
            <p className="section-subtitle">Temukan smartphone terbaik dengan teknologi terkini</p>
          </div>
          <div className="products">
            {phoneData.map(phone => (
              <ProductCard
                key={phone.id}
                phone={phone}
                isFavorite={favorites.has(phone.id)}
                onToggleFavorite={() => toggleFavorite(phone.id)}
                onInfoClick={() => handleInfoClick(phone)}
                onCommentClick={() => handleCommentClick(phone)}
                onAddToCart={() => addToCart(phone)}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Info Modal dengan layout gambar di atas */}
      {showInfoModal && selectedProduct && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal-content product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModals}>
              <Plus size={24} className="close-icon" />
            </button>
            <div className="modal-body">
              {/* Gambar di bagian atas */}
              <div className="product-gallery">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
                <div className="product-badge">
                  <span className="badge trending">Trending</span>
                  <span className="badge new">Baru</span>
                </div>
              </div>
              
              {/* Detail produk di bawah gambar */}
              <div className="product-details">
                <div className="product-header">
                  <h2>{selectedProduct.name}</h2>
                  <div className="product-meta">
                    <span className="brand">{selectedProduct.brand}</span>
                    <span className="category">{selectedProduct.category}</span>
                  </div>
                  <div className="rating-large">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} size={20} fill="#ffd700" color="#ffd700" />
                    ))}
                    <span>4.8 (1.2k reviews)</span>
                  </div>
                </div>

                <div className="price-section">
                  <p className="price">Rp {selectedProduct.price.toLocaleString('id-ID')}</p>
                  <p className="installment">Atau cicilan Rp {(selectedProduct.price / 12).toLocaleString('id-ID')}/bln</p>
                </div>

                <p className="description">{selectedProduct.description}</p>

                <div className="specifications">
                  <h4>📱 Spesifikasi Teknis</h4>
                  <div className="spec-grid">
                    <div className="modal-spec-item">
                      <Cpu size={18} />
                      <div>
                        <strong>Processor</strong>
                        <span>{selectedProduct.specs?.chip}</span>
                      </div>
                    </div>
                    <div className="modal-spec-item">
                      <Camera size={18} />
                      <div>
                        <strong>Kamera</strong>
                        <span>{selectedProduct.specs?.camera}</span>
                      </div>
                    </div>
                    <div className="modal-spec-item">
                      <Battery size={18} />
                      <div>
                        <strong>Baterai</strong>
                        <span>{selectedProduct.specs?.battery}</span>
                      </div>
                    </div>
                    <div className="modal-spec-item">
                      <div className="spec-icon">💾</div>
                      <div>
                        <strong>Storage</strong>
                        <span>{selectedProduct.specs?.storage}</span>
                      </div>
                    </div>
                    <div className="modal-spec-item">
                      <div className="spec-icon">📱</div>
                      <div>
                        <strong>Display</strong>
                        <span>{selectedProduct.specs?.display}</span>
                      </div>
                    </div>
                    <div className="modal-spec-item">
                      <div className="spec-icon">⚡</div>
                      <div>
                        <strong>OS</strong>
                        <span>{selectedProduct.specs?.os}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="btn-primary" onClick={() => addToCart(selectedProduct)}>
                    <Plus size={20} />
                    Tambah ke Keranjang
                  </button>
                  <button className="btn-secondary">
                    Beli Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comment Modal */}
      {showCommentModal && selectedProduct && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal-content comment-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModals}>
              <Plus size={24} className="close-icon" />
            </button>
            <div className="comment-header">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="comment-product-image" />
              <div>
                <h2>{selectedProduct.name}</h2>
                <p>{selectedProduct.brand}</p>
              </div>
            </div>
            
            <div className="comment-section">
              <textarea 
                placeholder="Bagikan pengalaman Anda dengan produk ini..."
                className="comment-input"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="4"
              ></textarea>
              <button className="submit-comment" onClick={handleAddComment}>
                Kirim Komentar
              </button>
            </div>

            <div className="comments-list">
              <h4>Komentar ({comments[selectedProduct.id]?.length || 0})</h4>
              {comments[selectedProduct.id]?.length > 0 ? (
                comments[selectedProduct.id].map(comment => (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-avatar">
                      {comment.text.charAt(0).toUpperCase()}
                    </div>
                    <div className="comment-content">
                      <div className="comment-meta">
                        <strong>Pengguna</strong>
                        <span className="comment-date">{comment.date}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-comments">
                  <MessageCircle size={48} color="#ccc" />
                  <p>Belum ada komentar untuk produk ini.</p>
                  <span>Jadilah yang pertama berkomentar!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default MainContent;