document.addEventListener('DOMContentLoaded', () => {
  
  // 1. FAQ 手風琴展開/收合
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-body').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 30 + 'px';
      }
    });
  });

  // 2. 預約課程彈窗控制
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('modal-close');
  const openBtns = document.querySelectorAll('.open-modal-btn');
  const bookingForm = document.getElementById('booking-form');
  const toast = document.getElementById('toast');

  function openModal() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // 3. 表單送出與 Toast 輕提示
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('user-name').value;
    closeModal();
    bookingForm.reset();

    toast.querySelector('#toast-text').textContent = `感謝 ${name}！已收到預約，我們將致電與您確認。`;
    toast.classList.add('show');
    if (navigator.vibrate) navigator.vibrate(50);
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  });

});
