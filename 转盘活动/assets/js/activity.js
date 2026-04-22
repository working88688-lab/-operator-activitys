(function () {
    var wheel = document.querySelector(".activity-wheel-img");
    var btn = document.querySelector(".activity-wheel-hit");
    var toast = document.getElementById("toastBackdrop");
    var toastPrize = document.getElementById("toastPrize");
    var toastRemain = document.getElementById("toastRemain");
    var toastClose = document.getElementById("toastClose");

    if (!wheel || !btn) return;

    var rotation = 0;
    var spinning = false;

    var prizes =
        typeof window.__ACTIVITY_PRIZES__ !== "undefined" &&
        window.__ACTIVITY_PRIZES__.length
            ? window.__ACTIVITY_PRIZES__
            : null;
    if (!prizes) {
        var prizesJson = btn.getAttribute("data-prizes");
        try {
            prizes = prizesJson ? JSON.parse(prizesJson) : [];
        } catch (e) {
            prizes = [];
        }
    }
    if (!prizes.length) {
        prizes = ["谢谢参与", "金币礼包", "限定道具"];
    }

    function remaining() {
        var v = parseInt(btn.getAttribute("data-remaining") || "0", 10);
        return isNaN(v) ? 0 : v;
    }

    function setRemaining(n) {
        btn.setAttribute("data-remaining", String(Math.max(0, n)));
    }

    function pickPrize() {
        return prizes[Math.floor(Math.random() * prizes.length)];
    }

    function openToast(text) {
        if (!toast || !toastPrize) return;
        toastPrize.textContent = text;
        if (toastRemain) {
            toastRemain.textContent =
                "剩余抽奖次数：" + remaining() + "（示意，未接接口）";
        }
        toast.classList.add("is-open");
        toast.setAttribute("aria-hidden", "false");
    }

    function closeToast() {
        if (!toast) return;
        toast.classList.remove("is-open");
        toast.setAttribute("aria-hidden", "true");
    }

    if (toastClose) {
        toastClose.addEventListener("click", closeToast);
    }
    if (toast) {
        toast.addEventListener("click", function (e) {
            if (e.target === toast) closeToast();
        });
    }

    function spin() {
        var n = remaining();
        if (spinning || n <= 0) {
            if (n <= 0) openToast("次数已用完");
            return;
        }
        spinning = true;
        btn.disabled = true;
        setRemaining(n - 1);

        rotation += 360 * 5 + Math.floor(Math.random() * 360);
        wheel.style.transform = "rotate(" + rotation + "deg)";

        window.setTimeout(function () {
            spinning = false;
            btn.disabled = remaining() <= 0;
            openToast(pickPrize());
        }, 4100);
    }

    btn.addEventListener("click", spin);

    if (remaining() <= 0) {
        btn.disabled = true;
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeToast();
    });
})();
