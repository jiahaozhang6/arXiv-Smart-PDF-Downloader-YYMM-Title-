// ==UserScript==
// @name         arXiv Smart PDF Downloader (YYMM + Title) - Enhanced
// @author       jiahaozhang6
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Download arXiv PDF with smart positioning and auto-hide button
// @match        https://arxiv.org/abs/*
// @match        https://arxiv.org/pdf/*
// @grant        GM_download
// ==/UserScript==

(function () {
    'use strict';

    // Extract YYMM from arXiv ID
    function extractYYMM() {
        const idMatch = window.location.pathname.match(/(\d{2})(\d{2})\.\d{5}/);
        if (!idMatch) return "0000";
        return idMatch[1] + idMatch[2];
    }

    // Clean title for Windows filename
    function cleanTitle(title) {
        return title
            .replace(/Title:\s*/i, "")
            .replace(/[\\/:*?"<>|]/g, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    // Fetch title from abs page if on the PDF page
    async function getTitle() {
        if (location.href.includes("/abs/")) {
            const titleEl = document.querySelector("h1.title");
            return titleEl ? cleanTitle(titleEl.innerText) : "untitled";
        } else {
            const absUrl = location.href
                .replace("/pdf/", "/abs/")
                .replace(/\.pdf$/, "");

            try {
                const res = await fetch(absUrl);
                const html = await res.text();
                const match = html.match(/<h1 class="title[^>]*>(.*?)<\/h1>/);
                if (match) {
                    const temp = document.createElement("div");
                    temp.innerHTML = match[1];
                    return cleanTitle(temp.textContent);
                }
            } catch (e) {
                console.error("Failed to fetch title:", e);
            }
            return "untitled";
        }
    }

    async function addSmartButton() {
        const yymm = extractYYMM();
        const title = await getTitle();
        const filename = `${yymm} - ${title}.pdf`;

        // Determine correct PDF URL
        const pdfUrl = location.href.includes("/pdf/")
            ? location.href.replace(/\.pdf$/, "") + ".pdf"
            : location.href.replace("/abs/", "/pdf/") + ".pdf";

        // Create smart download button
        const btn = document.createElement("button");
        btn.textContent = "⬇ Download PDF";
        btn.title = "Click to download PDF with smart filename";

        // 按钮样式 - 右侧中间定位
        btn.style.cssText = `
            position: fixed;
            top: 50%;
            right: 0;
            transform: translateY(-50%) translateX(80%);
            z-index: 999999;
            background: #007bff;
            color: white;
            border: none;
            padding: 12px 16px;
            border-radius: 6px 0 0 6px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: -2px 2px 10px rgba(0,0,0,0.2);
            white-space: nowrap;
            font-weight: bold;
        `;

        // 智能隐藏/显示功能
        let hideTimeout;
        const hideDelay = 2000;

        function showButton() {
            btn.style.transform = 'translateY(-50%) translateX(0)';
            btn.style.background = '#007bff';
            clearTimeout(hideTimeout);
        }

        function hideButton() {
            btn.style.transform = 'translateY(-50%) translateX(80%)';
        }

        function scheduleHide() {
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(hideButton, hideDelay);
        }

        // 鼠标靠近右侧时显示按钮
        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth - e.clientX < 100) {
                showButton();
                scheduleHide();
            }
        });

        // 按钮交互
        btn.addEventListener('mouseenter', () => {
            showButton();
            clearTimeout(hideTimeout);
        });

        btn.addEventListener('mouseleave', scheduleHide);

        // 下载功能
        btn.addEventListener('click', () => {
            GM_download({
                url: pdfUrl,
                name: filename,
                saveAs: true
            });
        });

        // 初始隐藏
        setTimeout(hideButton, 1000);

        document.body.appendChild(btn);

        // 添加键盘快捷键支持 (Alt+D)
        document.addEventListener('keydown', (e) => {
            if (e.altKey && e.key === 'd') {
                e.preventDefault();
                showButton();
                scheduleHide();
                btn.style.background = '#28a745';
                setTimeout(() => {
                    btn.style.background = '#007bff';
                }, 300);
            }
        });
    }

    // 确保页面加载完成后添加按钮
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addSmartButton);
    } else {
        addSmartButton();
    }
})();