for (const form of document.querySelectorAll("[data-demo-newsletter]")) {
  const status = form.querySelector('[role="status"]');
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("Oi_OFx");
    status.textContent = "Đã kiểm tra định dạng email. Bản demo không lưu địa chỉ hay gửi bản tin.";
    form.reset();
  });
  form.querySelector('button[type="submit"]').disabled = false;
}
