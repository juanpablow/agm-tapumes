const track = (name, params = {}) => {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
    if (typeof window.gtag === "function") window.gtag("event", name, params);
    if (typeof window.fbq === "function") window.fbq("trackCustom", name, params);
  } catch (_) {}
};

const cookieBox = document.getElementById("cookie");
const showCookie = () => {
  cookieBox.hidden = false;
  document.getElementById("cookie-reject").focus();
};
const answerCookie = (granted) => {
  setConsent(granted);
  cookieBox.hidden = true;
  track(granted ? "cookie_accept" : "cookie_reject");
};
const isPolicyPage = Boolean(document.querySelector("[data-policy]"));
try {
  if (!isPolicyPage && !localStorage.getItem("agm_cookie_consent")) showCookie();
} catch (_) {
  if (!isPolicyPage) showCookie();
}
document
  .getElementById("cookie-accept")
  .addEventListener("click", () => answerCookie(true));
document
  .getElementById("cookie-reject")
  .addEventListener("click", () => answerCookie(false));
document.getElementById("cookie-prefs").addEventListener("click", showCookie);
cookieBox.addEventListener("click", (e) => {
  if (e.target === cookieBox) cookieBox.hidden = true;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cookieBox.hidden = true;
});
