export function initApp() {
    const root = document.getElementById("app-records");
    if (!root) return;
  
    const state = {
      records: [],
      query: "",
      category: "all",
      sort: "date-desc",
      loading: true,
      error: null
    };
  
    const sorters = {
      "date-desc": (a, b) => b.date.localeCompare(a.date),
      "amount-desc": (a, b) => b.amount - a.amount
    };
  
    function debounce(fn, delay = 300) {
      let id;
      return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), delay); };
    }
  
    function visibleRecords() {
      const q = state.query.trim().toLowerCase();
      return state.records
        .filter((r) => state.category === "all" || r.category === state.category)
        .filter((r) => !q || r.title.toLowerCase().includes(q)) // Đã sửa r.trader thành r.title
        .sort(sorters[state.sort]);
    }
  
    function render() {
      const container = document.getElementById("records-list");
      const statusEl = document.getElementById("app-status");
      if (!container) return;
  
      if (state.loading) {
        statusEl.textContent = "Đang tải danh sách phim...";
        container.innerHTML = "";
        return;
      }
  
      if (state.error) {
        statusEl.textContent = state.error;
        container.innerHTML = "";
        return;
      }
  
      const list = visibleRecords();
      statusEl.textContent = `Hiển thị ${list.length} bộ phim`;
  
      const template = document.getElementById("row-template");
      const rows = list.map((record) => {
        const clone = template.content.firstElementChild.cloneNode(true);

        clone.querySelector("[data-cell='title']").textContent = record.title;
        clone.querySelector("[data-cell='category']").textContent = record.category;
        clone.querySelector("[data-cell='amount']").textContent = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(record.amount);
        clone.querySelector("[data-cell='date']").textContent = record.date;
        return clone;
      });
  
      container.replaceChildren(...rows);
    }
  
    async function loadRecords() {
      try {
        const res = await fetch("./records.json");
        if (!res.ok) throw new Error(`Máy chủ trả về ${res.status}`);
        state.records = await res.json();
      } catch (err) {
        state.error = `Không tải được dữ liệu: ${err.message}`;
      } finally {
        state.loading = false;
        render();
      }
    }
  
    document.getElementById("search-input")?.addEventListener("input", debounce((e) => {
      state.query = e.target.value;
      render();
    }, 300));
  
    document.getElementById("category-filter")?.addEventListener("change", (e) => {
      state.category = e.target.value;
      render();
    });
  
    document.getElementById("sort-select")?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      render();
    });
  
    loadRecords();
  }