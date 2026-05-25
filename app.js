const STORAGE_KEY = "rumoHomologacaoMateriais.v1";

const stages = [
  "Solicitação / enquadramento",
  "Orçamento e contratação",
  "Amostras recebidas",
  "Ensaios laboratoriais",
  "Instalação em campo",
  "Cura / acompanhamento",
  "Relatório técnico",
  "Parecer do especialista",
  "Homologado"
];

const stageWeights = stages.reduce((acc, stage, index) => {
  acc[stage] = Math.round((index / (stages.length - 1)) * 100);
  return acc;
}, {});

const statusLabels = {
  "em-andamento": "Em andamento",
  "atencao": "Atenção",
  "atrasado": "Atrasado",
  "concluido": "Concluído",
  "pausado": "Pausado"
};

const defaultProjects = [
  {
    id: crypto.randomUUID(),
    company: "Fundimisa",
    material: "Ombreira FD056 Fast-clip",
    processType: "Homologação",
    lab: "LAEDE",
    currentStage: "Cura / acompanhamento",
    status: "em-andamento",
    owner: "Especialista Rumo",
    nextDeadline: "2026-01-12",
    nextAction: "Acompanhar ensaio de bitola após 28 dias de cura e consolidar resultados.",
    tests: "Fixação; geração longitudinal; carregamento repetido; inspeção visual; resistência elétrica; arrancamento nas ombreiras; torque nas ombreiras.",
    summary: "6 ombreiras da Fundimisa instaladas no dormente lote 2321, km 38, cav. 5.",
    budgetDate: "2025-12-02",
    samplesDate: "2025-12-08",
    installationDate: "2025-12-09",
    reportUrl: "RE-8640-EF-001-00.pdf",
    createdAt: "2025-12-02T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    company: "Condutec",
    material: "Ombreira W16 Fast-clip",
    processType: "Homologação",
    lab: "MIB e LAEDE",
    currentStage: "Relatório técnico",
    status: "atencao",
    owner: "Especialista Rumo",
    nextDeadline: "2026-02-22",
    nextAction: "Validar laudo MIB e decidir se segue para parecer técnico.",
    tests: "Análise micrográfica óptica qualitativa; dureza Brinell ASTM E10-18; coquilhamento; análise química; tração ASTM E8/E8M-22.",
    summary: "4 ombreiras da Condutec instaladas no dormente bitola larga lote 2520, molde 37 e cavidade 6.",
    budgetDate: "2026-01-13",
    samplesDate: "2026-01-14",
    installationDate: "2026-02-11",
    reportUrl: "Laudo MIB-0048-26",
    createdAt: "2026-01-13T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    company: "Cavan-FN",
    material: "Ombreira HFOB02 E-clip",
    processType: "Ensaio de NC",
    lab: "MIB",
    currentStage: "Ensaios laboratoriais",
    status: "em-andamento",
    owner: "Qualidade / Especialista",
    nextDeadline: "2026-03-04",
    nextAction: "Concluir ensaios metalográficos e registrar evidências do lote 2369.",
    tests: "Análise micrográfica; dureza Brinell; coquilhamento; análise química; emissão óptica por centelhamento; tração.",
    summary: "4 dormentes bitola larga com ombreiras E-clip quebradas da Ferro Norte estão sendo enviados para fábrica para futuros ensaios.",
    budgetDate: null,
    samplesDate: "2027-02-19",
    installationDate: null,
    reportUrl: "",
    createdAt: "2026-02-19T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    company: "Hipper Freios",
    material: "Ombreira HFOB08 Fast-clip",
    processType: "Ensaio de NC",
    lab: "MIB",
    currentStage: "Parecer do especialista",
    status: "atencao",
    owner: "Especialista Rumo",
    nextDeadline: "2026-01-05",
    nextAction: "Emitir parecer sobre microestrutura/propriedades mecânicas divergentes do projeto.",
    tests: "Análise micrográfica; dureza Brinell ASTM E10-18; coquilhamento; análise química; tração.",
    summary: "Material não apresentou microestrutura nem propriedades mecânicas divergentes do projeto das HFs. Aguardando decisão final.",
    budgetDate: "2025-12-30",
    samplesDate: "2025-12-17",
    installationDate: null,
    reportUrl: "Laudo MIB-0001-26",
    createdAt: "2025-12-30T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    company: "Hipper Freios",
    material: "Ombreira HFOB02 E-clip",
    processType: "Ensaio de NC",
    lab: "MIB",
    currentStage: "Homologado",
    status: "concluido",
    owner: "Especialista Rumo",
    nextDeadline: "2025-09-05",
    nextAction: "Arquivar laudo e lições aprendidas.",
    tests: "Análise micrográfica; dureza Brinell ASTM E10-18; coquilhamento; análise química; tração.",
    summary: "Amostras E-clip apresentaram grafitas em veios. Estrutura vermicular e não nodular. ISO caracteriza ferro fundido cinzento.",
    budgetDate: "2025-08-25",
    samplesDate: null,
    installationDate: null,
    reportUrl: "Laudo MIB-0842-25.pdf",
    createdAt: "2025-08-25T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    company: "Rumo",
    material: "Ombreira E-clip",
    processType: "Ensaio de NC",
    lab: "MIB",
    currentStage: "Amostras recebidas",
    status: "em-andamento",
    owner: "Especialista Rumo",
    nextDeadline: "2026-03-10",
    nextAction: "Enviar amostras para MIB e abrir ordem de ensaio.",
    tests: "Análise micrográfica; dureza Brinell; coquilhamento; análise química; emissão óptica; tração.",
    summary: "8 DM quebraram ombreiras Fast-clip no KM 58+718 Santa Ernestina. 2 dessas amostras foram para MIB.",
    budgetDate: null,
    samplesDate: "2026-03-10",
    installationDate: null,
    reportUrl: "",
    createdAt: "2026-03-10T09:00:00.000Z",
    updatedAt: new Date().toISOString()
  }
];

let projects = loadProjects();
let filters = {
  search: "",
  status: "",
  stage: "",
  owner: ""
};

const el = (id) => document.getElementById(id);

function loadProjects() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProjects));
    return defaultProjects;
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : defaultProjects;
  } catch {
    return defaultProjects;
  }
}

function saveProjects() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function dateToBR(value) {
  if (!value) return "-";
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat("pt-BR").format(date);
}

function daysUntil(value) {
  if (!value) return null;
  const today = new Date();
  today.setHours(0,0,0,0);
  const deadline = new Date(`${value}T00:00:00`);
  return Math.ceil((deadline - today) / 86400000);
}

function getEffectiveStatus(project) {
  if (project.status === "concluido" || project.status === "pausado") return project.status;
  const days = daysUntil(project.nextDeadline);
  if (days !== null && days < 0) return "atrasado";
  if (days !== null && days <= 7) return "atencao";
  return project.status;
}

function progressOf(project) {
  if (project.status === "concluido") return 100;
  return stageWeights[project.currentStage] ?? 0;
}

function filteredProjects() {
  return projects.filter(project => {
    const haystack = [
      project.company,
      project.material,
      project.processType,
      project.lab,
      project.currentStage,
      project.owner,
      project.nextAction,
      project.tests,
      project.summary
    ].join(" ").toLowerCase();

    const matchesSearch = !filters.search || haystack.includes(filters.search.toLowerCase());
    const effectiveStatus = getEffectiveStatus(project);
    const matchesStatus = !filters.status || effectiveStatus === filters.status || project.status === filters.status;
    const matchesStage = !filters.stage || project.currentStage === filters.stage;
    const matchesOwner = !filters.owner || project.owner === filters.owner;

    return matchesSearch && matchesStatus && matchesStage && matchesOwner;
  });
}

function statusPill(status) {
  return `<span class="status-pill status-${status}">${statusLabels[status] || status}</span>`;
}

function setupSelects() {
  const stageFilter = el("stageFilter");
  const currentStage = el("currentStage");
  [stageFilter, currentStage].forEach(select => {
    if (!select) return;
    const first = select.id === "stageFilter" ? `<option value="">Todas</option>` : "";
    select.innerHTML = first + stages.map(stage => `<option value="${stage}">${stage}</option>`).join("");
  });

  const owners = [...new Set(projects.map(p => p.owner).filter(Boolean))].sort();
  el("ownerFilter").innerHTML = `<option value="">Todos</option>` + owners.map(owner => `<option value="${owner}">${owner}</option>`).join("");
}

function renderKPIs(list) {
  const total = list.length;
  const atrasados = list.filter(p => getEffectiveStatus(p) === "atrasado").length;
  const atencao = list.filter(p => getEffectiveStatus(p) === "atencao").length;
  const concluidos = list.filter(p => p.status === "concluido" || p.currentStage === "Homologado").length;
  const avg = total ? Math.round(list.reduce((sum, p) => sum + progressOf(p), 0) / total) : 0;

  const items = [
    { label: "Projetos ativos", value: total, hint: "na visão atual" },
    { label: "Atrasados", value: atrasados, hint: "exigem ação imediata" },
    { label: "Em atenção", value: atencao, hint: "vencem em até 7 dias" },
    { label: "Progresso médio", value: `${avg}%`, hint: `${concluidos} concluído(s)` }
  ];

  el("kpiGrid").innerHTML = items.map(item => `
    <article class="kpi-card">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <small>${item.hint}</small>
    </article>
  `).join("");
}

function renderStageBars(list) {
  const counts = stages.map(stage => ({
    stage,
    count: list.filter(p => p.currentStage === stage).length
  })).filter(item => item.count > 0 || list.length === 0);

  const max = Math.max(1, ...counts.map(item => item.count));
  el("stageBars").innerHTML = counts.length ? counts.map(item => `
    <div class="stage-row">
      <strong>${item.stage}</strong>
      <div class="bar"><span style="width:${(item.count / max) * 100}%"></span></div>
      <b>${item.count}</b>
    </div>
  `).join("") : `<div class="empty">Nenhum projeto encontrado com os filtros atuais.</div>`;
}

function renderAlerts(list) {
  const risky = [...list]
    .map(project => ({ project, days: daysUntil(project.nextDeadline), status: getEffectiveStatus(project) }))
    .filter(item => item.status === "atrasado" || item.status === "atencao")
    .sort((a, b) => (a.days ?? 999) - (b.days ?? 999))
    .slice(0, 6);

  el("alertsList").innerHTML = risky.length ? risky.map(({project, days, status}) => `
    <article class="alert ${status === "atrasado" ? "critical" : "warning"}">
      <strong>${project.company} · ${project.material}</strong>
      <p class="muted">${days < 0 ? `Vencido há ${Math.abs(days)} dia(s)` : `Vence em ${days} dia(s)`} — ${project.nextAction || "Sem próxima ação definida."}</p>
      ${statusPill(status)}
    </article>
  `).join("") : `<div class="empty">Sem alertas críticos neste momento.</div>`;
}

function renderDecisions(list) {
  const sorted = [...list]
    .filter(project => project.status !== "concluido")
    .sort((a, b) => {
      const da = daysUntil(a.nextDeadline) ?? 9999;
      const db = daysUntil(b.nextDeadline) ?? 9999;
      return da - db;
    })
    .slice(0, 8);

  el("decisionList").innerHTML = sorted.length ? sorted.map(project => `
    <article class="decision-item">
      <div>
        <strong>${project.company} · ${project.material}</strong>
        <p class="muted">${project.nextAction || "Definir próxima ação."}</p>
        <span class="stage-pill">${project.currentStage}</span>
      </div>
      <button type="button" class="ghost small" data-edit="${project.id}">Editar</button>
    </article>
  `).join("") : `<div class="empty">Não há ações pendentes nesta visão.</div>`;
}

function renderKanban(list) {
  const board = el("kanbanBoard");
  board.innerHTML = stages.map(stage => {
    const cards = list.filter(p => p.currentStage === stage);
    return `
      <section class="kanban-column">
        <h3>${stage} <span>${cards.length}</span></h3>
        ${cards.length ? cards.map(project => `
          <article class="kanban-card">
            <div class="card-top">
              <strong>${project.company}</strong>
              ${statusPill(getEffectiveStatus(project))}
            </div>
            <p>${project.material}</p>
            <div class="progress-line"><span style="width:${progressOf(project)}%"></span></div>
            <footer>
              <small>${dateToBR(project.nextDeadline)}</small>
              <button type="button" class="ghost small" data-edit="${project.id}">Editar</button>
            </footer>
          </article>
        `).join("") : `<div class="empty">Sem projetos</div>`}
      </section>
    `;
  }).join("");
}

function renderTable(list) {
  el("projectsTable").innerHTML = list.length ? list.map(project => {
    const effectiveStatus = getEffectiveStatus(project);
    return `
      <tr>
        <td><strong>${project.company}</strong><br><span class="muted">${project.processType}</span></td>
        <td>${project.material}<br><span class="muted">${project.lab || "-"}</span></td>
        <td>${project.currentStage}</td>
        <td class="progress-cell">
          <div class="progress-line"><span style="width:${progressOf(project)}%"></span></div>
          <small class="muted">${progressOf(project)}%</small>
        </td>
        <td>${statusPill(effectiveStatus)}</td>
        <td>${project.nextAction || "-"}</td>
        <td>${dateToBR(project.nextDeadline)}</td>
        <td>${project.owner || "-"}</td>
        <td><button type="button" class="ghost small" data-edit="${project.id}">Editar</button></td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="9"><div class="empty">Nenhum projeto encontrado.</div></td></tr>`;
}

function renderDeadlines(list) {
  const withDeadlines = [...list]
    .filter(project => project.nextDeadline)
    .sort((a, b) => new Date(a.nextDeadline) - new Date(b.nextDeadline));

  el("deadlineList").innerHTML = withDeadlines.length ? withDeadlines.map(project => {
    const days = daysUntil(project.nextDeadline);
    const status = getEffectiveStatus(project);
    return `
      <article class="deadline-item">
        <div class="deadline-date">
          ${dateToBR(project.nextDeadline)}
          <small class="muted">${days < 0 ? `${Math.abs(days)}d atraso` : `${days}d`}</small>
        </div>
        <div>
          <strong>${project.company} · ${project.material}</strong>
          <p class="muted">${project.nextAction || "Sem próxima ação definida."}</p>
        </div>
        ${statusPill(status)}
      </article>
    `;
  }).join("") : `<div class="empty">Sem prazos cadastrados.</div>`;
}

function renderSidebarFocus(list) {
  const overdue = list.filter(p => getEffectiveStatus(p) === "atrasado").length;
  const reports = list.filter(p => p.currentStage === "Relatório técnico").length;
  const sample = overdue ? `${overdue} item(ns) atrasado(s)` : reports ? `${reports} laudo(s) para validar` : "Manter pipeline atualizado";
  el("sidebarFocus").textContent = sample;
}

function renderAll() {
  const list = filteredProjects();
  setupSelects();
  renderKPIs(list);
  renderStageBars(list);
  renderAlerts(list);
  renderDecisions(list);
  renderKanban(list);
  renderTable(list);
  renderDeadlines(list);
  renderSidebarFocus(list);
}

function openProjectDialog(project = null) {
  el("projectForm").reset();
  el("deleteProjectBtn").style.visibility = project ? "visible" : "hidden";
  el("modalTitle").textContent = project ? "Editar homologação" : "Nova homologação";

  const data = project || {
    id: "",
    company: "",
    material: "",
    processType: "Homologação",
    lab: "",
    currentStage: stages[0],
    status: "em-andamento",
    owner: "Especialista Rumo",
    nextDeadline: "",
    nextAction: "",
    tests: "",
    summary: "",
    budgetDate: "",
    samplesDate: "",
    installationDate: "",
    reportUrl: ""
  };

  Object.entries(data).forEach(([key, value]) => {
    const input = el(key === "id" ? "projectId" : key);
    if (input) input.value = value || "";
  });

  el("projectDialog").showModal();
}

function closeProjectDialog() {
  el("projectDialog").close();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const id = el("projectId").value || crypto.randomUUID();
  const existing = projects.find(project => project.id === id);

  const project = {
    id,
    company: el("company").value.trim(),
    material: el("material").value.trim(),
    processType: el("processType").value,
    lab: el("lab").value.trim(),
    currentStage: el("currentStage").value,
    status: el("status").value,
    owner: el("owner").value.trim(),
    nextDeadline: el("nextDeadline").value || null,
    nextAction: el("nextAction").value.trim(),
    tests: el("tests").value.trim(),
    summary: el("summary").value.trim(),
    budgetDate: el("budgetDate").value || null,
    samplesDate: el("samplesDate").value || null,
    installationDate: el("installationDate").value || null,
    reportUrl: el("reportUrl").value.trim(),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  projects = existing ? projects.map(item => item.id === id ? project : item) : [project, ...projects];
  saveProjects();
  closeProjectDialog();
  renderAll();
}

function deleteCurrentProject() {
  const id = el("projectId").value;
  if (!id) return;
  const project = projects.find(p => p.id === id);
  const ok = confirm(`Excluir "${project.company} · ${project.material}"?`);
  if (!ok) return;
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  closeProjectDialog();
  renderAll();
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(projects, null, 2)], { type: "application/json;charset=utf-8" });
  downloadBlob(blob, `backup-homologacao-rumo-${new Date().toISOString().slice(0,10)}.json`);
}

function exportCSV() {
  const headers = ["empresa", "material", "processo", "laboratorio", "etapa", "status", "responsavel", "prazo", "proxima_acao", "ensaios", "resumo"];
  const rows = projects.map(p => [
    p.company, p.material, p.processType, p.lab, p.currentStage, statusLabels[getEffectiveStatus(p)], p.owner, p.nextDeadline, p.nextAction, p.tests, p.summary
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(value => `"${String(value ?? "").replaceAll('"', '""')}"`).join(";"))
    .join("\n");

  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  downloadBlob(blob, `homologacoes-rumo-${new Date().toISOString().slice(0,10)}.csv`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error("Formato inválido");
      projects = imported.map(item => ({
        ...item,
        id: item.id || crypto.randomUUID(),
        updatedAt: new Date().toISOString()
      }));
      saveProjects();
      renderAll();
      alert("Importação concluída com sucesso.");
    } catch (error) {
      alert("Não foi possível importar. Verifique se o arquivo é um JSON exportado por este sistema.");
    }
  };
  reader.readAsText(file);
}

function resetData() {
  const ok = confirm("Isso substituirá seus dados locais pelos exemplos iniciais. Exporte um backup antes se precisar preservar informações.");
  if (!ok) return;
  projects = defaultProjects.map(project => ({ ...project, id: crypto.randomUUID(), updatedAt: new Date().toISOString() }));
  saveProjects();
  renderAll();
}

function switchView(view) {
  document.querySelectorAll("[data-view]").forEach(section => section.classList.toggle("active", section.dataset.view === view));
  document.querySelectorAll("[data-view-link]").forEach(link => link.classList.toggle("active", link.dataset.viewLink === view));
}

function setupEvents() {
  window.addEventListener("hashchange", () => switchView(location.hash.replace("#", "") || "dashboard"));

  document.querySelectorAll("[data-view-link]").forEach(link => {
    link.addEventListener("click", () => switchView(link.dataset.viewLink));
  });

  el("newProjectBtn").addEventListener("click", () => openProjectDialog());
  el("closeDialogBtn").addEventListener("click", closeProjectDialog);
  el("cancelDialogBtn").addEventListener("click", closeProjectDialog);
  el("projectForm").addEventListener("submit", handleFormSubmit);
  el("deleteProjectBtn").addEventListener("click", deleteCurrentProject);

  document.body.addEventListener("click", event => {
    const editBtn = event.target.closest("[data-edit]");
    if (!editBtn) return;
    const project = projects.find(p => p.id === editBtn.dataset.edit);
    if (project) openProjectDialog(project);
  });

  el("searchInput").addEventListener("input", event => {
    filters.search = event.target.value;
    renderAll();
  });

  el("statusFilter").addEventListener("change", event => {
    filters.status = event.target.value;
    renderAll();
  });

  el("stageFilter").addEventListener("change", event => {
    filters.stage = event.target.value;
    renderAll();
  });

  el("ownerFilter").addEventListener("change", event => {
    filters.owner = event.target.value;
    renderAll();
  });

  el("resetFiltersBtn").addEventListener("click", () => {
    filters = { search: "", status: "", stage: "", owner: "" };
    el("searchInput").value = "";
    el("statusFilter").value = "";
    el("stageFilter").value = "";
    el("ownerFilter").value = "";
    renderAll();
  });

  el("exportJsonBtn").addEventListener("click", exportJSON);
  el("exportJsonBtn2").addEventListener("click", exportJSON);
  el("exportCsvBtn").addEventListener("click", exportCSV);
  el("printBtn").addEventListener("click", () => window.print());
  el("resetDataBtn").addEventListener("click", resetData);

  el("importJsonInput").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (file) importJSON(file);
    event.target.value = "";
  });

  el("themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("rumoHomologacao.theme", next);
  });
}

function bootstrap() {
  const savedTheme = localStorage.getItem("rumoHomologacao.theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;

  setupSelects();
  setupEvents();
  switchView(location.hash.replace("#", "") || "dashboard");
  renderAll();
}

bootstrap();
