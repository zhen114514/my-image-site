async function loadGallery() {
  const gallery = document.getElementById('gallery');

  try {
    const res = await fetch('manifest.json?t=' + Date.now());
    if (!res.ok) throw new Error('无法加载 manifest.json');
    const data = await res.json();
    const items = data.images || [];

    if (items.length === 0) {
      gallery.innerHTML =
        '<div class="empty">还没有图片，管理员上传后会显示在这里。</div>';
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
      gallery.appendChild(card);
    }
  } catch (e) {
    gallery.innerHTML =
      '<div class="empty">加载失败：' + e.message + '</div>';
  }
}

loadGallery();
