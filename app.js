function renderGallery(container, items, emptyText) {
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `<div class="empty">${emptyText}</div>`;
    return;
  }

  for (const item of items) {
    const card = document.createElement('a');
    card.className = 'card';
    card.href = item.url;
    card.download = item.name;
    card.title = '点击下载 ' + item.name;

    const img = document.createElement('img');
    img.src = item.url;
    img.alt = item.name;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'overlay';

    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = item.name;

    overlay.appendChild(name);
    card.appendChild(img);
    card.appendChild(overlay);
    container.appendChild(card);
  }
}

async function loadGallery() {
  const gallery = document.getElementById('gallery');
  const sensitiveGallery = document.getElementById('sensitive-gallery');

  try {
    const res = await fetch('manifest.json?t=' + Date.now());
    if (!res.ok) throw new Error('无法加载 manifest.json');
    const data = await res.json();

    renderGallery(
      gallery,
      data.images || [],
      '还没有图片，管理员上传后会显示在这里。'
    );

    renderGallery(
      sensitiveGallery,
      data.sensitive || [],
      '这个栏目还没有图片。'
    );
  } catch (e) {
    gallery.innerHTML =
      '<div class="empty">加载失败：' + e.message + '</div>';
  }
}

// 折叠逻辑：点击标题栏 → 弹确认框 → 确定展开 / 取消保持收起
function setupSensitiveToggle() {
  const btn = document.getElementById('sensitive-toggle');
  const body = document.getElementById('sensitive-body');
  if (!btn || !body) return;

  btn.addEventListener('click', function () {
    const isOpen = body.classList.contains('open');

    if (isOpen) {
      // 收起不需要确认
      body.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      return;
    }

    // 展开前提示
    const ok = confirm('可能会引起不适orz\n\n确定要查看吗？');
    if (ok) {
      body.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
}

loadGallery();
setupSensitiveToggle();
