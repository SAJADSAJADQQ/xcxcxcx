// Product Data

























































// بيانات المنتجات الأكثر مبيعاً (محدثة)
const bestSellers = [
    {
        id: 1,
        title: "OPTIMUM NUTRION Gold Standard 100% Whey",
        category: "protein",
        description: "Gold Standard 100% Whey - World's best-selling whey protein",
        price: "$79.99",
        originalPrice: "$89.99",
        image: "sss1.jpg",
        specifications: [
            "24g whey protein blend",
            "5.5g BCAAs",
            "4g glutamine & glutamine precursors",
            "Gluten-free",
            "Instantized for easy mixing",
            "76 servings per container"
        ],
        featured: true,
        sales: 5234,
        rating: 4.9,
        badge: "BEST SELLER"
    },
    {
        id: 2,
        title: "OPTIMUM NUTRION Casein Protein",
        category: "protein",
        description: "High-quality casein for sustained amino acid release",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "sss1.jpg",
        specifications: [
            "24g sustained-release casein protein",
            "Slow digestion (7-8 hours)",
            "Ideal for nighttime use",
            "Supports muscle recovery during sleep",
            "28 servings per container"
        ],
        featured: true,
        sales: 3256,
        rating: 4.8,
        badge: "POPULAR"
    },
    {
        id: 3,
        title: "OPTIMUM NUTRION Creatine Monohydrate",
        category: "protein",
        description: "100% pure creatine monohydrate powder",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "sss1.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "200 servings per container"
        ],
        featured: true,
        sales: 2879,
        rating: 4.7,
        badge: "TOP RATED"
    },
    {
        id: 4,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "sss1.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: false,
        sales: 2654,
        rating: 4.8,
        badge: "BEST SELLER"
    },
    {
        id: 5,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "sss1.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
        featured: false,
        sales: 2456,
        rating: 4.6,
        badge: "HOT"
    },
    {
        id: 6,
        title: "DYMATIZE ISO 100 Hydrolyzed Protein",
        category: "amino",
        description: "100% hydrolyzed whey protein isolate",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "sss1.jpg",
        specifications: [
            "25g hydrolyzed whey protein isolate",
            "Zero fat and sugar",
            "Easy digestion and fast absorption",
            "71 servings per container"
        ],
        featured: false,
        sales: 2210,
        rating: 4.7,
        badge: "QUALITY"
    },
    {
        id: 7,
        title: "ULTIMATE NUTRITION C4 Pre-Workout",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "sss1.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false,
        sales: 2987,
        rating: 4.8,
        badge: "BEST SELLER"
    },
    {
        id: 8,
        title: "USN Professional Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "sss1.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false,
        sales: 1987,
        rating: 4.5,
        badge: "LIMITED"
    }
];

// توليد النجوم للتقييم
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// عرض المنتجات الأكثر مبيعاً في السلايدر
function displayBestSellers() {
    const bestSellerSwiperWrapper = document.querySelector('.bestSellerSwiper .swiper-wrapper');
    if (!bestSellerSwiperWrapper) return;
    
    bestSellerSwiperWrapper.innerHTML = '';
    
    // ترتيب المنتجات حسب المبيعات (من الأعلى للأقل)
    const sortedProducts = [...bestSellers].sort((a, b) => b.sales - a.sales);
    
    sortedProducts.forEach(product => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        
        slide.innerHTML = `
            <div class="best-seller-badge">${product.badge}</div>
            <div class="sales-badge">
                <i class="fas fa-fire"></i>
                <span>${product.sales.toLocaleString()} sold</span>
            </div>
            
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-text">${product.rating}/5</span>
                </div>
                
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        bestSellerSwiperWrapper.appendChild(slide);
    });
    
    // Add event listeners to view details buttons
    document.querySelectorAll('.best-seller-slider .view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// تهيئة سلايدر المنتجات الأكثر مبيعاً
function initBestSellerSwiper() {
    if (document.querySelector('.bestSellerSwiper')) {
        const bestSellerSwiper = new Swiper('.bestSellerSwiper', {
            slidesPerView: 1,
            spaceBetween: 15,
            navigation: {
                nextEl: '.best-seller-slider .swiper-button-next',
                prevEl: '.best-seller-slider .swiper-button-prev',
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 25,
                }
            },
            loop: true,
            autoplay: {
                delay: 4500,
                disableOnInteraction: false,
            },
            observer: true,
            observeParents: true,
            speed: 800,
        });
        
        return bestSellerSwiper;
    }
    return null;
}

// تحديث تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swipers
    initSwipers();
    
    // Display featured products in slider
    displayFeaturedProducts();
    
    // Display best selling products in slider
    displayBestSellers();
    
    // Initialize best seller swiper
    initBestSellerSwiper();
    
    // Display all products in grid
    displayProducts();
    
    // Add event listeners for category slides
    document.querySelectorAll('.category-slide').forEach(slide => {
        slide.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProducts(category);
        });
    });
    
    console.log('AMZON Premium Supplements website loaded successfully');
});










































const products = [
    // OPTIMUM NUTRION Products
    {
        id: 1,
        title: "OPTIMUM NUTRION Gold Standard 100% Whey",
        category: "protein",
        description: "Gold Standard 100% Whey - World's best-selling whey protein",
        price: "$79.99",
        originalPrice: "$89.99",
        image: "s1.jpg",
        specifications: [
            "24g whey protein blend",
            "5.5g BCAAs",
            "4g glutamine & glutamine precursors",
            "Gluten-free",
            "Instantized for easy mixing",
            "76 servings per container"
        ],
        featured: false
    },
    {
        id: 2,
        title: "OPTIMUM NUTRION Casein Protein",
        category: "protein",
        description: "High-quality casein for sustained amino acid release",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s2.jpg",
        specifications: [
            "24g sustained-release casein protein",
            "Slow digestion (7-8 hours)",
            "Ideal for nighttime use",
            "Supports muscle recovery during sleep",
            "28 servings per container"
        ],
        featured: false
    },
    {
        id: 3,
        title: "OPTIMUM NUTRION Creatine Monohydrate",
        category: "protein",
        description: "100% pure creatine monohydrate powder",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s3.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "200 servings per container"
        ],
        featured: false
    },

    {
        id: 4,
        title: "OPTIMUM NUTRION Creatine Monohydrate",
        category: "protein",
        description: "100% pure creatine monohydrate powder",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s4.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "200 servings per container"
        ],
        featured: false
    },

    // NUTREX RESEARCH Products
    {
        id: 5,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s5.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: false
    },
     {
        id: 6,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s6.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: false
    },
     {
        id: 7,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s7.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: false
    },
     {
        id: 8,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s8.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: false
    },
    {
        id: 9,
        title: "NUTREX RESEARCH BCAA Amino Acids",
        category: "creatine",
        description: "Branched-chain amino acids in 2:1:1 ratio",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s9.jpg",
        specifications: [
            "Optimal 2:1:1 ratio (Leucine, Isoleucine, Valine)",
            "Supports muscle recovery and reduces soreness",
            "Reduces exercise fatigue",
            "30 servings per container"
        ],
        featured: false
    },

     {
        id: 10,
        title: "NUTREX RESEARCH BCAA Amino Acids",
        category: "creatine",
        description: "Branched-chain amino acids in 2:1:1 ratio",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s10.jpg",
        specifications: [
            "Optimal 2:1:1 ratio (Leucine, Isoleucine, Valine)",
            "Supports muscle recovery and reduces soreness",
            "Reduces exercise fatigue",
            "30 servings per container"
        ],
        featured: false
    },


    // ANIMAL Products
    {
        id: 11,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s11.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
        featured: false
    },
      {
        id: 13,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s12.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
     
    },
      {
        id: 13,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s113.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
       
    },
      {
        id: 14,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s14.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
     
    },
    {
        id: 15,
        title: "ANIMAL BCAA Powder",
        category: "energy",
        description: "Essential amino acids for athletes",
        price: "$39.99",
        originalPrice: "$44.99",
        image: "s15.jpg",
        specifications: [
            "8g of BCAAs per serving",
            "Optimal 2:1:1 ratio",
            "Great tasting and easy to mix",
            "30 servings per container"
        ],
        
    },

      {
        id: 16,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s16.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
        featured: false
    },

    // DYMATIZ Products
    {
        id: 17,
        title: "DYMATIZE ISO 100 Hydrolyzed Protein",
        category: "amino",
        description: "100% hydrolyzed whey protein isolate",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s17.jpg",
        specifications: [
            "25g hydrolyzed whey protein isolate",
            "Zero fat and sugar",
            "Easy digestion and fast absorption",
            "71 servings per container"
        ],
        featured: false
    },
     {
        id: 18,
        title: "DYMATIZE ISO 100 Hydrolyzed Protein",
        category: "amino",
        description: "100% hydrolyzed whey protein isolate",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s18.jpg",
        specifications: [
            "25g hydrolyzed whey protein isolate",
            "Zero fat and sugar",
            "Easy digestion and fast absorption",
            "71 servings per container"
        ],
        featured: false
    },
    {
        id: 19,
        title: "DYMATIZE CREATINE MICRONIZED",
        category: "amino",
        description: "Micronized creatine for fast dissolution",
        price: "$29.99",
        originalPrice: "$34.99",
        image: "s19.jpg",
        specifications: [
            "100% micronized creatine",
            "Fast dissolution and better absorption",
            "Unflavored",
            "200 servings per container"
        ],
        featured: false
    },

    // MUSCLETECH Products
    {
        id: 20,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s20.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },

     {
        id: 21,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s21.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured:false
    },

     {
        id: 22,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s22.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },

     {
        id: 23,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s23.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured:false
    },

     {
        id: 24,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s24.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },

     {
        id: 25,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s25.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 26,
        title: "EXTRIFIT ",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s26.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 27,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s27.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 28,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s28.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 29,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s29.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 30,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s30.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },

     {
        id: 31,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s31.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 32,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s32.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 34,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s34.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id: 35,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s35.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },


     {
        id:36,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s36.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },



     {
        id: 37,
        title: "EXTRIFIT Whey Protein",
        category: "EXTRIFIT",
        description: "Premium whey protein with creatine",
        price: "$84.99",
        originalPrice: "$94.99",
        image: "s37.jpg",
        specifications: [
            "30g premium protein blend",
            "3g creatine monohydrate",
            "5g glutamine",
            "Supports muscle growth and recovery",
            "62 servings per container"
        ],
        featured: false
    },
   
    // BSN Products
    {
        id: 38,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s38.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },
   {
        id:39,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s39.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },

     {
        id: 40,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s40.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },


     {
        id: 41,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s41.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },



     {
        id: 42,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s42.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },


     {
        id: 43,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s43.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },


     {
        id: 45,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s45.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },


     {
        id: 46,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s46.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },


     {
        id: 47,
        title: "GAT SPORT Whey Protein",
        category: "GAT SPORT",
        description: "Ultra-premium protein matrix",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s47.jpg",
        specifications: [
            "22g protein matrix",
            "10g essential amino acids",
            "Excellent taste and mixability",
            "Gluten-free",
            "48 servings per container"
        ],
        featured: false
    },

    // ULTIMATE NUTRITION Products
    {
        id: 48,
        title: "CELLUCOR C4 Pre-Workout",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s48.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },


     {
        id: 49,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s49.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },

     {
        id: 50,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s50.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },

     {
        id: 51,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s51.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },

     {
        id: 52,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s52.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },



     {
        id: 53,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s53.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },


     {
        id: 54,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s54.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },




     {
        id: 56,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s56.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },





     {
        id: 57,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s57.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },





     {
        id: 58,
        title: "ULTIMATE NUTRITION",
        category: "ULTIMATE NUTRITION",
        description: "World's best-selling pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s58.jpg",
        specifications: [
            "Explosive energy and focus",
            "Increased muscle pumps",
            "Enhanced endurance",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: false
    },




   

    // JYM Supplement Science Products
    {
        id: 56,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s56.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },
     {
        id: 57,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s57.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },

      {
        id: 58,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s58.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },
      {
        id: 59,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s59.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },

      {
        id: 60,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s60.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },

      {
        id: 61,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s61.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },


      {
        id: 62,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s62.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },



      {
        id: 63,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s63.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },


      {
        id: 64,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s64.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },

      {
        id: 65,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s65.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },

      {
        id: 67,
        title: "USN Pre-Workout",
        category: "USN",
        description: "Scientifically formulated pre-workout",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s67.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Increased muscle pumps",
            "No artificial dyes",
            "30 servings per container"
        ],
        featured: false
    },


    

    // RSP Products
    {
        id: 68,
        title: "RSP TrueFit Protein Powder",
        category: "MUSCLETECH",
        description: "Complete protein and superfood blend",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s68.jpg",
        specifications: [
            "25g protein per serving",
            "Superfood and veggie blend",
            "Digestive enzymes",
            "Great taste and mixability",
            "28 servings per container"
        ],
        featured:false
    },
    {
        id: 69,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s69.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },



    {
        id: 70,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s70.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },


    {
        id: 71,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s71.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },



    {
        id: 72,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s72.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },



    {
        id: 73,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s73.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },

    {
        id: 74,
        title: "RSP AminoLean Energy Drink",
        category: "MUSCLETECH",
        description: "Fat burner with amino acids",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s74.jpg",
        specifications: [
            "5g amino acids",
            "Natural energy and focus",
            "Supports fat loss",
            "0 sugar, low calorie",
            "30 servings per container"
        ],
        featured: false
    },
    // BPI Sports Products
    {
        id: 36,
        title: "BPI SPORTS Best Protein",
        category: "bpi",
        description: "Multi-source protein blend",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "sss1.jpg",
        specifications: [
            "24g premium protein blend",
            "Excellent taste profile",
            "Easy mixing formula",
            "Gluten-free",
            "28 servings per container"
        ],
        featured: true
    },
    {
        id: 37,
        title: "BPI SPORTS 1MR Vortex",
        category: "bpi",
        description: "Extreme pre-workout energy",
        price: "$54.99",
        originalPrice: "$64.99",
        image: "sss1.jpg",
        specifications: [
            "Extreme energy and focus",
            "Enhanced endurance",
            "Increased muscle pumps",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: true
    },
    {
        id: 38,
        title: "BPI SPORTS Best BCAA",
        category: "bpi",
        description: "Optimal BCAA ratio formula",
        price: "$42.99",
        originalPrice: "$47.99",
        image: "sss1.jpg",
        specifications: [
            "7g BCAA 2:1:1 ratio",
            "Electrolytes for hydration",
            "Supports recovery",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: true
    },

    // EVOGEN Products
    {
        id: 39,
        title: "EVOGEN EVP Plus Pre-Workout",
        category: "evogen",
        description: "Professional-grade pre-workout",
        price: "$64.99",
        originalPrice: "$74.99",
        image: "sss1.jpg",
        specifications: [
            "Clinically dosed ingredients",
            "Sustained energy and focus",
            "Enhanced pumps and vascularity",
            "No artificial colors",
            "30 servings per container"
        ],
        featured: true
    },
    {
        id: 40,
        title: "EVOGEN IsoJect Protein",
        category: "evogen",
        description: "Ultra-pure whey protein isolate",
        price: "$79.99",
        originalPrice: "$89.99",
        image: "s40.jpg",
        specifications: [
            "26g pure whey isolate",
            "Zero fat and lactose",
            "Instant mixing formula",
            "Great tasting flavors",
            "27 servings per container"
        ],
        featured: false
    },
    {
        id: 41,
        title: "EVOGEN GlycoJect Carbs",
        category: "evogen",
        description: "Intra-workout carbohydrate formula",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s41.jpg",
        specifications: [
            "Highly branched cyclic dextrin",
            "Fast carbohydrate absorption",
            "Supports endurance",
            "Easy on stomach",
            "30 servings per container"
        ],
        featured: false
    },

    // REDCON1 Products
    {
        id: 42,
        title: "REDCON1 Total War Pre-Workout",
        category: "redcon",
        description: "Military-grade pre-workout",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s42.jpg",
        specifications: [
            "Extreme energy and focus",
            "Enhanced pumps and endurance",
            "No artificial flavors",
            "Military-inspired formula",
            "30 servings per container"
        ],
        featured: false
    },
    {
        id: 43,
        title: "REDCON1 Big Noise Nitric Oxide",
        category: "redcon",
        description: "Advanced nitric oxide booster",
        price: "$49.99",
        originalPrice: "$54.99",
        image: "s43.jpg",
        specifications: [
            "Maximum muscle pumps",
            "Enhanced vascularity",
            "Improved blood flow",
            "Supports nutrient delivery",
            "30 servings per container"
        ],
        featured:false
    },
    {
        id: 44,
        title: "REDCON1 MRE Meal Replacement",
        category: "redcon",
        description: "Real food protein powder",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s44.jpg",
        specifications: [
            "Whole food protein sources",
            "Complete meal replacement",
            "Excellent nutritional profile",
            "Great taste options",
            "20 servings per container"
        ],
        featured: false
    },

    // KAGED MUSCLE Products
    {
        id: 45,
        title: "KAGED MUSCLE In-Kaged Pre-Workout",
        category: "kaged",
        description: "Clean, stimulant-based pre-workout",
        price: "$54.99",
        originalPrice: "$64.99",
        image: "s45.jpg",
        specifications: [
            "Sustained energy without crash",
            "Enhanced focus and endurance",
            "No artificial colors or dyes",
            "Third-party tested",
            "30 servings per container"
        ],
        featured: false
    },
    {
        id: 46,
        title: "KAGED MUSCLE Re-Kaged Protein",
        category: "kaged",
        description: "Ultra-clean protein powder",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s46.jpg",
        specifications: [
            "28g hydrolyzed protein",
            "Zero sugar and fat",
            "Fast absorption",
            "Excellent mixability",
            "20 servings per container"
        ],
        featured: false
    },
    {
        id: 47,
        title: "KAGED MUSCLE Creatine HCl",
        category: "kaged",
        description: "Highly soluble creatine",
        price: "$39.99",
        originalPrice: "$44.99",
        image: "s47.jpg",
        specifications: [
            "Creatine hydrochloride",
            "Increased solubility",
            "Reduced water retention",
            "Easy to mix",
            "120 servings per container"
        ],
        featured: false
    },

    // GHOST Products
    {
        id: 48,
        title: "GHOST Whey Protein",
        category: "ghost",
        description: "Transparent label protein",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s48.jpg",
        specifications: [
            "Fully disclosed label",
            "Great tasting flavors",
            "No proprietary blends",
            "Transparent ingredient list",
            "25 servings per container"
        ],
        featured: false
    },
    {
        id: 49,
        title: "GHOST Legend Pre-Workout",
        category: "ghost",
        description: "Fully transparent pre-workout",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s49.jpg",
        specifications: [
            "Fully disclosed formula",
            "No proprietary blends",
            "Great energy and focus",
            "Awesome flavor collaborations",
            "30 servings per container"
        ],
        featured: false
    },
    {
        id: 50,
        title: "GHOST BCAA",
        category: "ghost",
        description: "Transparent BCAA formula",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s50.jpg",
        specifications: [
            "4.5g BCAA per serving",
            "Fully transparent label",
            "Great tasting flavors",
            "No artificial colors",
            "30 servings per container"
        ],
        featured: false
    }
];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const featuredSwiperWrapper = document.querySelector('.featuredSwiper .swiper-wrapper');
const modal = document.querySelector('.product-modal');
const closeModal = document.querySelector('.close-modal');
const mobileToggle = document.querySelector('.mobile-toggle');
const navList = document.querySelector('.nav-list');
const dropdowns = document.querySelectorAll('.dropdown');

// Category Translations - Now showing brand names
const categoryTranslations = {
    protein: "OPTIMUM NUTRION",
    creatine: "NUTREX RESEARCH",
    energy: "ANIMAL",
    amino: "DYMATIZ",
    muscletech: "EXTRIFIT",
    bsn: "GAT SPORT",
    cellucor: "ULTIMATE NUTRITION",
    gnc: "USN",
    jym: "MUSCLETECH",
    rsp: "RSP NUTRITION",
    bpi: "BPI SPORTS",
    evogen: "EVOGEN",
    redcon: "REDCON1",
    kaged: "KAGED MUSCLE",
    ghost: "GHOST"
};

// Swiper instances
let featuredSwiper = null;
let categorySwiper = null;

// Initialize Swipers
function initSwipers() {
    // Featured Products Swiper
    if (document.querySelector('.featuredSwiper')) {
        featuredSwiper = new Swiper('.featuredSwiper', {
            slidesPerView: 1,
            spaceBetween: 15,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 25,
                }
            },
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            observer: true,
            observeParents: true,
        });
    }
    
    // Category Swiper
    if (document.querySelector('.categorySwiper')) {
        categorySwiper = new Swiper('.categorySwiper', {
            slidesPerView: 2,
            spaceBetween: 15,
            navigation: {
                nextEl: '.cat-next',
                prevEl: '.cat-prev',
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                640: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 6,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 8,
                    spaceBetween: 20,
                }
            },
            centeredSlides: false,
            observer: true,
            observeParents: true,
        });
    }
}

// Display Featured Products in Slider
function displayFeaturedProducts() {
    if (!featuredSwiperWrapper) return;
    
    featuredSwiperWrapper.innerHTML = '';
    
    const featuredProducts = products.filter(product => product.featured);
    
    if (featuredProducts.length === 0) {
        featuredSwiperWrapper.innerHTML = '<div class="no-featured">No featured products available</div>';
        return;
    }
    
    featuredProducts.forEach(product => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        
        slide.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        featuredSwiperWrapper.appendChild(slide);
    });
    
    // Update Swiper if it exists
    if (featuredSwiper) {
        featuredSwiper.update();
    }
    
    // Add event listeners to view details buttons in slider
    document.querySelectorAll('.featured-slider .view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Display Products in Grid
function displayProducts(category = 'all') {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found in this category</div>';
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        productCard.style.opacity = '0';
        productCard.style.transform = 'translateY(20px)';
        
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
        
        // Animate each product card
        setTimeout(() => {
            productCard.style.transition = 'all 0.4s ease';
            productCard.style.opacity = '1';
            productCard.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // Add event listeners to the new buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Filter Products by Category (Brand)
function filterProducts(category) {
    // Remove active class from all slides
    document.querySelectorAll('.category-slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Add active class to the appropriate slide
    const activeSlide = document.querySelector(`.category-slide[data-category="${category}"]`);
    if (activeSlide) {
        activeSlide.classList.add('active');
        
        // Move swiper to active slide
        if (categorySwiper) {
            const slideIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
            categorySwiper.slideTo(slideIndex);
        }
    }
    
    // Display filtered products
    displayProducts(category);
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Fill product data in modal
    const modalImg = document.getElementById('modal-product-img');
    const modalTitle = document.getElementById('modal-product-title');
    const modalCategory = document.getElementById('modal-product-category');
    const modalPrice = document.getElementById('modal-product-price');
    const modalOriginalPrice = document.getElementById('modal-product-original-price');
    const modalSpecs = document.getElementById('modal-product-specs');
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (!modalImg || !modalTitle || !modalCategory || !modalPrice || !modalSpecs || !whatsappBtn) {
        console.error('Modal elements not found');
        return;
    }
    
    modalImg.src = product.image;
    modalImg.alt = product.title;
    modalTitle.textContent = product.title;
    modalCategory.textContent = categoryTranslations[product.category] || product.category;
    modalCategory.className = 'product-category';
    
    // Original price
    if (product.originalPrice) {
        modalOriginalPrice.textContent = product.originalPrice;
        modalOriginalPrice.style.display = 'inline';
    } else {
        modalOriginalPrice.style.display = 'none';
    }
    
    // Price
    modalPrice.textContent = product.price;
    
    // Specifications
    modalSpecs.innerHTML = '';
    product.specifications.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        modalSpecs.appendChild(li);
    });
    
    // Update WhatsApp link
    const productName = encodeURIComponent(product.title);
    const price = encodeURIComponent(product.price);
    whatsappBtn.href = `https://wa.me/7800925175?text=I'm%20interested%20in%20${productName}%20(${price})`;
    
    // Show modal with animation
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }, 10);
}

// Close Product Modal
function closeProductModal() {
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Mobile Menu Toggle
if (mobileToggle) {
    mobileToggle.addEventListener('click', function() {
        navList.classList.toggle('active');
    });
}

// Mobile Dropdowns
dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    
    if (link) {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal with close button
closeModal.addEventListener('click', closeProductModal);

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
            
            // Close dropdowns on mobile
            if (window.innerWidth <= 768) {
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-toggle')) {
        navList.classList.remove('active');
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swipers
    initSwipers();
    
    // Display featured products in slider
    displayFeaturedProducts();
    
    // Display all products in grid
    displayProducts();
    
    // Add event listeners for category slides
    document.querySelectorAll('.category-slide').forEach(slide => {
        slide.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProducts(category);
        });
    });
    
    // Touch events for better mobile experience
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    console.log('AMZON Premium Supplements website loaded successfully');
});