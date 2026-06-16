const plans = [
  {
    id: "value",
    name: "最具性价比方案",
    label: "已选方案",
    cost: "¥128,650",
    duration: "15天",
    desc: "SBS 卷材 + 节点增强 + 局部排水管更换",
    scope: "屋面防水老化渗漏，雨天多处渗水",
  },
  {
    id: "fast",
    name: "最快恢复方案",
    label: "工期优先",
    cost: "¥146,800",
    duration: "9天",
    desc: "快速拆除 + 双班组施工 + 聚氨酯加强",
    scope: "优先恢复使用，适用于连续降雨前抢修",
  },
  {
    id: "durable",
    name: "耐久升级方案",
    label: "寿命优先",
    cost: "¥172,300",
    duration: "21天",
    desc: "卷材重铺 + 保护层更新 + 排水坡度优化",
    scope: "一次性提升屋面排水与防水寿命",
  },
];

const stages = [
  "施工准备",
  "到场确认",
  "材料与过程核验",
  "隐蔽工程拍照",
  "最终验收测试",
  "竣工归档",
];

const baseTasks = [
  {
    group: "一、施工介入点",
    summary: "必须到场监督的关键施工节点",
    items: [
      {
        id: "site-confirm",
        title: "拆除屋面保护层，暴露渗漏点时到场确认",
        detail: "确认损坏范围、是否存在新增渗漏点，未确认不得进入大面积施工。",
        owner: "项目负责人",
        deadline: "2024-05-13",
        status: "done",
        required: true,
        blocking: false,
        photoRequired: false,
        photo: true,
      },
      {
        id: "before-cover",
        title: "防水层施工完成，覆盖保护层前到场旁站",
        detail: "核对卷材搭接宽度、节点附加层、收头密封和雨水口处理。",
        owner: "监理工程师",
        deadline: "2024-05-15",
        status: "active",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
      {
        id: "hot-work",
        title: "动火作业前安全合规检查",
        detail: "核对特种作业操作证、灭火器、易燃物清理和监护人到位。",
        owner: "安全员",
        deadline: "2024-05-15",
        status: "pending",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
    ],
  },
  {
    group: "二、材料与过程核验",
    summary: "材料真伪、规格和偷工减料风险",
    items: [
      {
        id: "material-roll",
        title: "SBS 防水卷材进场核验",
        detail: "检查品牌、批次、合格证、厚度是否达到 1.5mm，禁止劣质沥青卷材替代。",
        owner: "监理单位",
        deadline: "2024-05-16",
        status: "done",
        required: true,
        blocking: false,
        photoRequired: true,
        photo: true,
      },
      {
        id: "lap-width",
        title: "卷材搭接宽度与节点附加层核验",
        detail: "搭接宽度不小于 100mm，女儿墙、雨水口、管根位置附加层需单独留档。",
        owner: "施工单位",
        deadline: "2024-05-17",
        status: "active",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
      {
        id: "pipe-check",
        title: "局部排水管及配件核验",
        detail: "检查管材壁厚、管身喷码、接口密封圈，防止低等级管材替换。",
        owner: "项目负责人",
        deadline: "2024-05-17",
        status: "pending",
        required: false,
        blocking: false,
        photoRequired: false,
        photo: false,
      },
    ],
  },
  {
    group: "三、隐蔽工程拍照",
    summary: "覆盖后不可见工序的强制证据链",
    items: [
      {
        id: "hidden-route",
        title: "防水层覆盖前整体照片",
        detail: "拍摄屋面防水层全景、节点附加层和收头部位，照片需带时间地点水印。",
        owner: "现场负责人",
        deadline: "2024-05-18",
        status: "pending",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
      {
        id: "pressure-photo",
        title: "排水管打压试验仪表照片",
        detail: "压力表读数必须清晰可见，否则无法进入封槽或覆盖工序。",
        owner: "施工单位",
        deadline: "2024-05-18",
        status: "pending",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
    ],
  },
  {
    group: "四、最终验收测试",
    summary: "量化、可复核的完工验收动作",
    items: [
      {
        id: "pressure-test",
        title: "管路打压测试",
        detail: "打压泵加压至 0.8MPa，稳压 1 小时，压力降幅不得大于 0.05MPa。",
        owner: "施工单位",
        deadline: "2024-05-21",
        status: "pending",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
      {
        id: "water-test",
        title: "闭水/淋水试验",
        detail: "连续淋水 2 小时，室内观察点无渗水；关键部位用干纸巾擦拭无水渍。",
        owner: "监理工程师",
        deadline: "2024-05-21",
        status: "pending",
        required: true,
        blocking: true,
        photoRequired: true,
        photo: false,
      },
      {
        id: "site-clean",
        title: "观感恢复与现场清理",
        detail: "屋面恢复平整，建筑垃圾清运完毕，通道和排水口无堵塞。",
        owner: "业委会代表",
        deadline: "2024-05-22",
        status: "pending",
        required: true,
        blocking: false,
        photoRequired: false,
        photo: false,
      },
    ],
  },
];

const state = {
  activePlan: "value",
  filter: "all",
  tasks: structuredClone(baseTasks),
  activePhotoTaskId: null,
  signatureSaved: false,
  signatureHasInk: false,
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
let toastTimer = null;

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function allItems() {
  return state.tasks.flatMap((group) => group.items.map((item) => ({ ...item, group: group.group })));
}

function findTask(taskId) {
  for (const group of state.tasks) {
    const task = group.items.find((item) => item.id === taskId);
    if (task) return task;
  }
  return null;
}

function requiredComplete() {
  return allItems().filter((item) => item.required).every((item) => item.status === "done" && (!item.photoRequired || item.photo));
}

function blockingItems() {
  return allItems().filter((item) => item.blocking && (item.status !== "done" || (item.photoRequired && !item.photo)));
}

function completedCount() {
  return allItems().filter((item) => item.status === "done").length;
}

function updatePlanSummary() {
  const plan = plans.find((item) => item.id === state.activePlan);
  $("#activePlanName").textContent = plan.name;
  $("#activePlanDesc").textContent = plan.desc;
  $("#activePlanCost").textContent = plan.cost;
}

function renderPlans() {
  const container = $("#planOptions");
  container.innerHTML = plans
    .map((plan) => {
      const active = state.activePlan === plan.id ? "active" : "";
      return `
        <button class="plan-option ${active}" type="button" data-plan="${plan.id}">
          <span>${plan.label}</span>
          <strong>${plan.name}</strong>
          <small>${plan.desc}</small>
          <b>${plan.cost} / ${plan.duration}</b>
        </button>
      `;
    })
    .join("");

  $$(".plan-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.activePlan = button.dataset.plan;
      state.tasks = structuredClone(baseTasks);
      state.signatureSaved = false;
      state.signatureHasInk = false;
      clearSignature();
      updatePlanSummary();
      render();
    });
  });
}

function renderStages() {
  const blockers = blockingItems().length;
  let activeIndex = blockers ? 3 : requiredComplete() ? 5 : 2;
  $("#currentStageText").textContent = stages[activeIndex];
  $("#stageLine").innerHTML = stages
    .map((stage, index) => {
      let cls = index < activeIndex ? "done" : index === activeIndex ? "active" : "";
      if (blockers && index === 3) cls = "blocked";
      return `
        <div class="stage-step ${cls}">
          <span>${index + 1}</span>
          <strong>${stage}</strong>
        </div>
      `;
    })
    .join("");
}

function statusLabel(item) {
  if (item.status === "done") return '<span class="pill success">已完成</span>';
  if (item.status === "active") return '<span class="pill info">进行中</span>';
  if (item.blocking) return '<span class="pill danger">未完成阻塞</span>';
  return '<span class="pill muted">未开始</span>';
}

function taskVisible(item) {
  if (state.filter === "all") return true;
  if (state.filter === "done") return item.status === "done";
  if (state.filter === "active") return item.status === "active";
  return item.status !== "done";
}

function renderTasks() {
  const groups = state.tasks
    .map((group) => {
      const items = group.items.filter(taskVisible);
      if (!items.length) return "";
      const done = group.items.filter((item) => item.status === "done").length;
      return `
        <section class="task-group">
          <div class="task-group-head">
            <div>
              <h3>${group.group} <span>${done}/${group.items.length}</span></h3>
              <p>${group.summary}</p>
            </div>
          </div>
          <div class="task-table">
            ${items.map(renderTaskRow).join("")}
          </div>
        </section>
      `;
    })
    .join("");

  $("#taskGroups").innerHTML = groups || '<p class="empty-state">当前筛选下没有任务。</p>';
  bindTaskActions();
}

function renderTaskRow(item) {
  const checked = item.status === "done" ? "checked" : "";
  const photoBadge = item.photoRequired
    ? `<span class="mini-tag ${item.photo ? "ok" : "danger"}">${item.photo ? "照片已传" : "照片必传"}</span>`
    : "";
  const requiredBadge = item.required ? '<span class="mini-tag">必填</span>' : "";
  const blockBadge = item.blocking ? '<span class="mini-tag warn">阻塞</span>' : "";
  const uploadText = item.photo ? "查看照片" : "上传照片";

  return `
    <article class="task-row ${item.blocking && !item.photo && item.photoRequired ? "is-blocked" : ""}">
      <label class="check-cell">
        <input type="checkbox" data-check="${item.id}" ${checked} />
      </label>
      <div class="task-main">
        <div class="task-title-line">
          <strong>${item.title}</strong>
          ${requiredBadge}${photoBadge}${blockBadge}
        </div>
        <p>${item.detail}</p>
      </div>
      <div class="task-meta">
        <span>${item.owner}</span>
        <span>${item.deadline}</span>
      </div>
      <div class="task-state">${statusLabel(item)}</div>
      <div class="task-action">
        ${
          item.photoRequired
            ? `<button class="ghost-button small" type="button" data-photo="${item.id}">${uploadText}</button>`
            : `<button class="link-button" type="button" data-record="${item.id}">记录</button>`
        }
      </div>
    </article>
  `;
}

function bindTaskActions() {
  $$("[data-check]").forEach((input) => {
    input.addEventListener("change", () => {
      const task = findTask(input.dataset.check);
      if (!task) return;
      if (input.checked && task.photoRequired && !task.photo) {
        input.checked = false;
        openPhotoDialog(task.id);
        return;
      }
      task.status = input.checked ? "done" : "pending";
      render();
    });
  });

  $$("[data-photo]").forEach((button) => {
    button.addEventListener("click", () => openPhotoDialog(button.dataset.photo));
  });

  $$("[data-record]").forEach((button) => {
    button.addEventListener("click", () => {
      const task = findTask(button.dataset.record);
      if (!task) return;
      task.status = task.status === "done" ? "pending" : "done";
      showToast(`${task.title} 已${task.status === "done" ? "记录完成" : "改为待办"}`);
      render();
    });
  });
}

function renderBlockingBanner() {
  const blockers = blockingItems();
  const banner = $("#blockingBanner");
  if (!blockers.length) {
    banner.className = "blocking-banner ok";
    banner.innerHTML = "<strong>当前无阻塞项</strong><span>必填过程节点已满足，可推进至最终验收。</span>";
    return;
  }
  banner.className = "blocking-banner";
  banner.innerHTML = `
    <strong>未上传关键照片，无法进入下一步施工</strong>
    <span>${blockers.map((item) => item.title).slice(0, 2).join("、")}</span>
  `;
}

function renderProgress() {
  const total = allItems().length;
  const pct = Math.round((completedCount() / total) * 100);
  const circumference = 2 * Math.PI * 48;
  $("#progressPercent").textContent = `${pct}%`;
  $("#progressCenter").textContent = `${pct}%`;
  $("#progressCircle").style.strokeDasharray = `${circumference}`;
  $("#progressCircle").style.strokeDashoffset = `${circumference - (circumference * pct) / 100}`;
}

function renderSignatureState() {
  const canSign = requiredComplete();
  $("#saveSignatureBtn").disabled = !canSign || !state.signatureHasInk;
  $("#signatureCanvas").classList.toggle("disabled", !canSign);
  $("#signatureHint").textContent = canSign ? "请在签名板内签名确认。" : "完成所有必填项后可签名。";
  $("#signatureStatus").textContent = state.signatureSaved ? "已签名" : "待签名";
  $("#signatureStatus").className = state.signatureSaved ? "pill success" : "pill warn";
}

function openPhotoDialog(taskId) {
  state.activePhotoTaskId = taskId;
  const task = findTask(taskId);
  $("#photoRemark").value = `${task.title}：${task.detail}`;
  $("#watermarkText").textContent = buildWatermark();
  $("#photoDialog").showModal();
}

function buildWatermark() {
  const now = new Date();
  const stamp = now.toLocaleString("zh-CN", { hour12: false });
  return `${stamp} / 锦绣花园小区3号楼屋面 / 张伟`;
}

function confirmPhotoUpload(event) {
  event.preventDefault();
  const task = findTask(state.activePhotoTaskId);
  if (task) {
    task.photo = true;
    task.status = "done";
    showToast("现场照片已上传，已自动完成该节点");
  }
  $("#photoDialog").close();
  render();
}

function downloadTaskBook() {
  const plan = plans.find((item) => item.id === state.activePlan);
  const payload = {
    caseNo: "WX-202405-0032",
    selectedPlan: plan,
    generatedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
    supervisionAndAcceptance: state.tasks.map((group) => ({
      group: group.group,
      summary: group.summary,
      items: group.items.map((item) => ({
        title: item.title,
        detail: item.detail,
        owner: item.owner,
        deadline: item.deadline,
        required: item.required,
        blocking: item.blocking,
        photoRequired: item.photoRequired,
        status: item.status,
      })),
    })),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "施工监督与验收任务书-WX-202405-0032.json";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("任务书 JSON 已生成下载");
}

function renderAcceptanceDocument() {
  const plan = plans.find((item) => item.id === state.activePlan);
  const items = allItems();
  const photos = items.filter((item) => item.photo).length;
  const blockers = blockingItems();
  $("#acceptanceDocument").innerHTML = `
    <div class="doc-header">
      <div>
        <span class="section-eyebrow">电子归档文件</span>
        <h3>维修工程验收单</h3>
      </div>
      <span class="pill ${blockers.length ? "danger" : state.signatureSaved ? "success" : "warn"}">
        ${blockers.length ? "存在阻塞" : state.signatureSaved ? "可归档" : "待签名"}
      </span>
    </div>
    <dl class="doc-grid">
      <div><dt>案件编号</dt><dd>WX-202405-0032</dd></div>
      <div><dt>方案名称</dt><dd>${plan.name}</dd></div>
      <div><dt>施工单位</dt><dd>江苏建工装饰有限公司</dd></div>
      <div><dt>验收人</dt><dd>张伟 / 业委会代表</dd></div>
      <div><dt>测试证据</dt><dd>${photos} 张照片</dd></div>
      <div><dt>签名状态</dt><dd>${state.signatureSaved ? "已完成电子签名" : "未签名"}</dd></div>
    </dl>
    <div class="doc-section">
      <h4>监督与验收任务记录</h4>
      ${state.tasks
        .map(
          (group) => `
        <div class="doc-group">
          <strong>${group.group}</strong>
          ${group.items
            .map(
              (item) => `
            <p>
              <span>${item.status === "done" ? "通过" : "待办"}</span>
              ${item.title}；${item.detail}
            </p>
          `
            )
            .join("")}
        </div>
      `
        )
        .join("")}
    </div>
    <div class="doc-section">
      <h4>最终验收测试方法</h4>
      <p>管路打压：0.8MPa 稳压 1 小时，压力降幅不得大于 0.05MPa。</p>
      <p>闭水/淋水：连续淋水 2 小时，室内观察点无渗水，干纸巾擦拭无水渍。</p>
      <p>现场清理：屋面恢复平整，建筑垃圾清运完毕，排水口无堵塞。</p>
    </div>
  `;
}

function openAcceptance() {
  renderAcceptanceDocument();
  $("#acceptanceDialog").showModal();
}

function bindTabs() {
  $$("#taskTabs .tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      $$("#taskTabs .tab").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      renderTasks();
    });
  });
}

function setupSignature() {
  const canvas = $("#signatureCanvas");
  const ctx = canvas.getContext("2d");
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#1f2937";
  let drawing = false;

  function point(event) {
    const rect = canvas.getBoundingClientRect();
    const source = event.touches ? event.touches[0] : event;
    return {
      x: ((source.clientX - rect.left) / rect.width) * canvas.width,
      y: ((source.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function start(event) {
    if (!requiredComplete()) return;
    drawing = true;
    const p = point(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }

  function move(event) {
    if (!drawing) return;
    event.preventDefault();
    const p = point(event);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    state.signatureHasInk = true;
    renderSignatureState();
  }

  function end() {
    drawing = false;
  }

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: true });
  canvas.addEventListener("touchmove", move, { passive: false });
  canvas.addEventListener("touchend", end);
}

function clearSignature() {
  const canvas = $("#signatureCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  state.signatureSaved = false;
  state.signatureHasInk = false;
  renderSignatureState();
}

function bindGlobalActions() {
  $("#confirmPhotoBtn").addEventListener("click", confirmPhotoUpload);
  $("#quickPhotoBtn").addEventListener("click", () => {
    const first = allItems().find((item) => item.photoRequired && !item.photo);
    openPhotoDialog(first ? first.id : "hidden-route");
  });
  $("#materialBtn").addEventListener("click", () => {
    const task = findTask("material-roll");
    task.photo = true;
    task.status = "done";
    showToast("材料核验已记录，照片状态已补齐");
    render();
  });
  $("#signatureOpenBtn").addEventListener("click", () => {
    $(".signature-panel").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#clearSignatureBtn").addEventListener("click", clearSignature);
  $("#saveSignatureBtn").addEventListener("click", () => {
    if (!requiredComplete() || !state.signatureHasInk) return;
    state.signatureSaved = true;
    renderSignatureState();
    showToast("电子签名已保存，可生成验收单");
  });
  $("#acceptanceBtn").addEventListener("click", openAcceptance);
  $("#downloadBookBtn").addEventListener("click", downloadTaskBook);
  $("#printBtn").addEventListener("click", () => window.print());
  $("#exportAcceptanceBtn").addEventListener("click", (event) => {
    event.preventDefault();
    window.print();
  });
  $("#regenerateBtn").addEventListener("click", () => {
    state.tasks = structuredClone(baseTasks);
    state.signatureSaved = false;
    state.signatureHasInk = false;
    clearSignature();
    render();
    showToast("任务书已按当前方案重新生成");
  });
  $(".menu-button").addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
    showToast(document.body.classList.contains("nav-open") ? "导航已展开" : "导航已收起");
  });
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".nav-item").forEach((item) => item.classList.remove("active", "active-soft"));
      button.classList.add("active");
      showToast(`${button.textContent.trim()} 模块已选中，当前原型聚焦执行面板`);
    });
  });
}

function render() {
  renderPlans();
  renderStages();
  renderTasks();
  renderBlockingBanner();
  renderProgress();
  renderSignatureState();
}

document.addEventListener("DOMContentLoaded", () => {
  updatePlanSummary();
  bindTabs();
  bindGlobalActions();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  setupSignature();
  render();
});
