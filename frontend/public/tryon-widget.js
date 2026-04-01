/**
 * Try On Me - Embeddable E-Commerce Widget SDK
 * 
 * Usage:
 * Add <script src="https://tryonme.com/widget.js"></script> to your Shopify / WooCommerce product page.
 */
(function() {
    // 1. Create the floating Action Button
    const btn = document.createElement('button');
    btn.innerHTML = '<span style="font-size: 1.2rem;">🪄</span> Try On Me';
    btn.style.cssText = `
        position: fixed; 
        bottom: 30px; 
        right: 30px; 
        z-index: 999999; 
        padding: 16px 32px; 
        background: linear-gradient(135deg, #6d28d9, #ec4899); 
        color: white; 
        border-radius: 40px; 
        border: none; 
        font-family: inherit;
        font-weight: 700; 
        font-size: 16px;
        cursor: pointer; 
        box-shadow: 0 10px 30px rgba(109, 40, 217, 0.4);
        transition: transform 0.2s, box-shadow 0.2s;
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    
    btn.onmouseover = () => btn.style.transform = 'translateY(-2px)';
    btn.onmouseout = () => btn.style.transform = 'translateY(0)';

    btn.onclick = () => {
        // 2. Extract Product Image from current page's metadata (Shopify/WooCommerce standard)
        const productImageUrl = document.querySelector('meta[property="og:image"]')?.content || '';
        const productTitle = document.querySelector('meta[property="og:title"]')?.content || 'Selected Garment';

        // 3. Create full-screen Overlay Modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; 
            top: 0; left: 0; 
            width: 100vw; height: 100vh; 
            background: rgba(0,0,0,0.85); 
            z-index: 10000000; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            backdrop-filter: blur(15px);
            opacity: 0;
            transition: opacity 0.3s;
        `;
        
        // 4. Close Button
        const closeBtn = document.createElement('span');
        closeBtn.innerHTML = '×';
        closeBtn.style.cssText = `
            position: absolute; 
            top: 20px; right: 30px; 
            font-size: 48px; 
            color: white; 
            cursor: pointer;
            z-index: 2;
            transition: color 0.2s;
        `;
        closeBtn.onmouseover = () => closeBtn.style.color = '#ec4899';
        closeBtn.onmouseout = () => closeBtn.style.color = 'white';
        closeBtn.onclick = () => {
            modal.style.opacity = '0';
            setTimeout(() => document.body.removeChild(modal), 300);
        };
        
        // 5. Iframe to load the interactive Try-On React App Flow
        const iframe = document.createElement('iframe');
        // Pointing to our deployed URL (using localhost for development testing here)
        iframe.src = `http://localhost:5173/try-on?productUrl=${encodeURIComponent(productImageUrl)}&productName=${encodeURIComponent(productTitle)}&embed=true`;
        iframe.style.cssText = `
            width: 90%; 
            max-width: 1200px; 
            height: 90vh; 
            border: 1px solid rgba(255,255,255,0.1); 
            border-radius: 24px; 
            box-shadow: 0 0 60px rgba(0,0,0,0.6);
            background: #0a0a0a;
            transform: scale(0.95);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        `;
        
        modal.appendChild(closeBtn);
        modal.appendChild(iframe);
        document.body.appendChild(modal);

        // Animate modal in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            iframe.style.transform = 'scale(1)';
        });
    };

    // Inject into page
    document.body.appendChild(btn);
})();
