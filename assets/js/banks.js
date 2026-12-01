/* Bank account data and page interactions only. */
const BANK_ACCOUNTS = [
   {
    nameAr: "مصرف الأندلس — الحساب الأول",
    nameEn: "Andalus Bank — Account 1",
    logo: "assets/banks/andalus.webp",
    holder: "أحمد رمضان محمد عبدالسميع",
    account: "202101435701019",
    iban: "LY59027101202101435701019"
  },
    {
    nameAr: "مصرف شمال إفريقيا",
    nameEn: "North Africa Bank",
    logo: "assets/banks/north-africa.webp",
    holder: "عبدالسلام رمضان محمد عبدالسميع",
    account: "036011214200015",
    iban: "LY92007036036011214200015"
  },
  {
    nameAr: "مصرف الأندلس — الحساب الثاني",
    nameEn: "Andalus Bank — Account 2",
    logo: "assets/banks/andalus.webp",
    holder: "عبدالسلام رمضان محمد عبدالسميع",
    account: "202101415601012",
    iban: "LY89027101202101415601012"
  },
  {
    nameAr: "مصرف التجاري الوطني",
    nameEn: "National Commercial Bank",
    logo: "assets/banks/national-commercial-bank.webp",
    holder: "عبدالسلام رمضان محمد عبدالسميع",
    account: "093012364749015",
    iban: "LY76004093093012364749015"
  }

 
  
];

const translations = {
  ar: {
    holder: "اسم صاحب الحساب",
    account: "رقم الحساب",
    iban: "رقم الحساب الدولي (IBAN)",
    copyAccount: "نسخ رقم الحساب",
    copyIban: "نسخ رقم الآيبان",
    copied: "تم نسخ {label} بنجاح",
    failed: "تعذر النسخ؛ يمكنك تحديد الرقم ونسخه يدوياً.",
    whatsapp: "مرحباً، أود الاستفسار عن التحويل المصرفي."
  },
  en: {
    holder: "Account holder",
    account: "Account number",
    iban: "International account number (IBAN)",
    copyAccount: "Copy account number",
    copyIban: "Copy IBAN",
    copied: "{label} copied successfully",
    failed: "Copy failed. Please select and copy the number manually.",
    whatsapp: "Hello, I would like to ask about a bank transfer."
  }
};

let currentLanguage = "ar";
const grid = document.getElementById("bankGrid");
const toast = document.getElementById("bankToast");
let toastTimer;

function tr(key) {
  return translations[currentLanguage][key];
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyValue(value, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      if (!copied) throw new Error("Copy failed");
    }
    notify(tr("copied").replace("{label}", label));
  } catch {
    notify(tr("failed"));
  }
}

function createField(value, label, buttonLabel) {
  const field = document.createElement("div");
  field.className = "field";

  const title = document.createElement("div");
  title.className = "field-label";
  title.textContent = label;

  const wrap = document.createElement("div");
  wrap.className = "value-wrap";

  const number = document.createElement("div");
  number.className = "value";
  number.dir = "ltr";
  number.textContent = value;

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "copy-button";
  copyButton.textContent = buttonLabel;
  copyButton.addEventListener("click", () => copyValue(value, label));

  wrap.append(number);
  field.append(title, wrap, copyButton);
  return field;
}

function renderBanks() {
  grid.replaceChildren();

  BANK_ACCOUNTS.forEach((bank) => {
    const card = document.createElement("article");
    card.className = "bank-card";

    const head = document.createElement("div");
    head.className = "bank-card-head";

    const logoBox = document.createElement("div");
    logoBox.className = "bank-logo";
    const logo = document.createElement("img");
    logo.src = bank.logo;
    logo.alt = currentLanguage === "ar" ? bank.nameAr : bank.nameEn;
    logo.loading = "lazy";
    logoBox.append(logo);
    head.append(logoBox);

    const beneficiary = document.createElement("div");
    beneficiary.className = "beneficiary";
    const holderLabel = document.createElement("span");
    holderLabel.textContent = tr("holder") + ":";
    const holderName = document.createElement("b");
    holderName.textContent = bank.holder;
    beneficiary.append(holderLabel, holderName);

    card.append(
      head,
      beneficiary,
      createField(bank.account, tr("account"), tr("copyAccount")),
      createField(bank.iban, tr("iban"), tr("copyIban"))
    );
    grid.append(card);
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("en", language === "en");

  document.querySelectorAll("[data-ar], [data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-ar-html], [data-en-html]").forEach((element) => {
    element.innerHTML = element.dataset[language + "Html"];
  });

  document.getElementById("languageToggle").textContent = language === "ar" ? "EN" : "ع";
  document.getElementById("bankWhatsapp").href =
    "https://wa.me/218944445594?text=" + encodeURIComponent(tr("whatsapp"));

  renderBanks();
}

document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

setLanguage("ar");
