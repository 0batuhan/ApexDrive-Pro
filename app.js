// MaskTrack - JS App Logic

// --- STATE MANAGEMENT ---
let tasks = [];
let team = [];
let backlog = [];
let risks = [];
let activeTab = 'dashboard';

const CURRENT_DATA_VERSION = 'v8_pms_features';

// Default Data Initialization
const defaultTasks = [
    // 1. Hammadde ve Girdi Yönetimi
    { id: "1", name: "Hammadde ve Girdi Yönetimi", isParent: true, parentId: null, collapsed: true, color: "#14b8a6", duration: 0, dependency: "Yok", assignee: "Ahmet Yılmaz", priority: "Orta", status: "Tamamlandı" },
    { id: "1.1", name: "Hammadde Tedarik Planlaması", isParent: false, parentId: "1", collapsed: false, color: "#14b8a6", duration: 2, dependency: "Yok", assignee: "Ahmet Yılmaz", priority: "Orta", status: "Tamamlandı", isMilestone: false },
    { id: "1.2", name: "Hammadde Girişi ve Kontrolü", isParent: false, parentId: "1", collapsed: false, color: "#14b8a6", duration: 2, dependency: "1.1", assignee: "Ahmet Yılmaz", priority: "Orta", status: "Tamamlandı", isMilestone: true },
    { id: "1.3", name: "Malzeme Depolama ve Stok Güncelleme", isParent: false, parentId: "1", collapsed: false, color: "#14b8a6", duration: 1, dependency: "1.2", assignee: "Ahmet Yılmaz", priority: "Orta", status: "Tamamlandı", isMilestone: false },
    { id: "1.4", name: "Üretim İçin Malzeme Sevki", isParent: false, parentId: "1", collapsed: false, color: "#14b8a6", duration: 1, dependency: "1.3", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı", isMilestone: false },

    // 2. Üretim Hattı Hazırlığı
    { id: "2", name: "Üretim Hattı Hazırlığı", isParent: true, parentId: null, collapsed: true, color: "#f43f5e", duration: 0, dependency: "Yok", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı" },
    { id: "2.1", name: "Makine ve Ekipman Kontrolü", isParent: false, parentId: "2", collapsed: false, color: "#f43f5e", duration: 2, dependency: "1.4", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı", isMilestone: false },
    { id: "2.2", name: "Makine Temizliği ve Ayarları", isParent: false, parentId: "2", collapsed: false, color: "#f43f5e", duration: 2, dependency: "2.1", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı", isMilestone: false },
    { id: "2.3", name: "Kalıp ve Aparat Montajı", isParent: false, parentId: "2", collapsed: false, color: "#f43f5e", duration: 1, dependency: "2.2", assignee: "Mehmet Kaya", priority: "Yüksek", status: "Tamamlandı", isMilestone: false },
    { id: "2.4", name: "Test Üretimi", isParent: false, parentId: "2", collapsed: false, color: "#f43f5e", duration: 1, dependency: "2.3", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı", isMilestone: true },

    // 3. Maske Üretim Süreci
    { id: "3", name: "Maske Üretim Süreci", isParent: true, parentId: null, collapsed: true, color: "#a855f7", duration: 0, dependency: "Yok", assignee: "Mehmet Kaya", priority: "Yüksek", status: "Devam Ediyor" },
    { id: "3.1", name: "Kumaş Katmanlarının Beslenmesi", isParent: false, parentId: "3", collapsed: false, color: "#a855f7", duration: 1, dependency: "2.4", assignee: "Mehmet Kaya", priority: "Orta", status: "Tamamlandı", isMilestone: false },
    { id: "3.2", name: "Maske Gövdesinin Üretilmesi", isParent: false, parentId: "3", collapsed: false, color: "#a855f7", duration: 3, dependency: "3.1", assignee: "Mehmet Kaya", priority: "Yüksek", status: "Devam Ediyor", isMilestone: false },
    { id: "3.3", name: "Burun Teli Yerleştirme", isParent: false, parentId: "3", collapsed: false, color: "#a855f7", duration: 1, dependency: "3.2", assignee: "Mehmet Kaya", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "3.4", name: "Kulak Lastiği Kaynatma", isParent: false, parentId: "3", collapsed: false, color: "#a855f7", duration: 1, dependency: "3.3", assignee: "Mehmet Kaya", priority: "Orta", status: "Bekliyor", isMilestone: true },

    // 4. Kalite Kontrol Süreci
    { id: "4", name: "Kalite Kontrol Süreci", isParent: true, parentId: null, collapsed: true, color: "#3b82f6", duration: 0, dependency: "Yok", assignee: "Ayşe Demir", priority: "Yüksek", status: "Bekliyor" },
    { id: "4.1", name: "Görsel Kontrol", isParent: false, parentId: "4", collapsed: false, color: "#3b82f6", duration: 1, dependency: "3.4", assignee: "Ayşe Demir", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "4.2", name: "Ölçü ve Dayanıklılık Testi", isParent: false, parentId: "4", collapsed: false, color: "#3b82f6", duration: 1, dependency: "4.1", assignee: "Ayşe Demir", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "4.3", name: "Filtrasyon (BFE) Testi", isParent: false, parentId: "4", collapsed: false, color: "#3b82f6", duration: 1, dependency: "4.2", assignee: "Ayşe Demir", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "4.4", name: "Uygunluk Onayı", isParent: false, parentId: "4", collapsed: false, color: "#3b82f6", duration: 1, dependency: "4.3", assignee: "Ayşe Demir", priority: "Yüksek", status: "Bekliyor", isMilestone: true },

    // 5. Paketleme Süreci
    { id: "5", name: "Paketleme Süreci", isParent: true, parentId: null, collapsed: true, color: "#f97316", duration: 0, dependency: "Yok", assignee: "Elif Çetin", priority: "Orta", status: "Bekliyor" },
    { id: "5.1", name: "Maske Sayma ve Gruplama", isParent: false, parentId: "5", collapsed: false, color: "#f97316", duration: 1, dependency: "4.4", assignee: "Elif Çetin", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "5.2", name: "Paketleme", isParent: false, parentId: "5", collapsed: false, color: "#f97316", duration: 2, dependency: "5.1", assignee: "Elif Çetin", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "5.3", name: "Etiketleme", isParent: false, parentId: "5", collapsed: false, color: "#f97316", duration: 1, dependency: "5.2", assignee: "Elif Çetin", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "5.4", name: "Koliye Yerleştirme", isParent: false, parentId: "5", collapsed: false, color: "#f97316", duration: 1, dependency: "5.3", assignee: "Elif Çetin", priority: "Orta", status: "Bekliyor", isMilestone: true },

    // 6. Depolama ve Sevkiyat
    { id: "6", name: "Depolama ve Sevkiyat", isParent: true, parentId: null, collapsed: true, color: "#84cc16", duration: 0, dependency: "Yok", assignee: "Hasan Arslan", priority: "Orta", status: "Bekliyor" },
    { id: "6.1", name: "Ürün Depolama", isParent: false, parentId: "6", collapsed: false, color: "#84cc16", duration: 1, dependency: "5.4", assignee: "Hasan Arslan", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "6.2", name: "Sevkiyat Planlaması", isParent: false, parentId: "6", collapsed: false, color: "#84cc16", duration: 1, dependency: "6.1", assignee: "Hasan Arslan", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "6.3", name: "Yükleme ve Sevk İşlemleri", isParent: false, parentId: "6", collapsed: false, color: "#84cc16", duration: 1, dependency: "6.2", assignee: "Hasan Arslan", priority: "Orta", status: "Bekliyor", isMilestone: false },
    { id: "6.4", name: "Sevkiyat Takibi", isParent: false, parentId: "6", collapsed: false, color: "#84cc16", duration: 1, dependency: "6.3", assignee: "Hasan Arslan", priority: "Orta", status: "Bekliyor", isMilestone: true }
];

const defaultTeam = [
    { name: "Ahmet Yılmaz", role: "Üretim Müdürü", dailyRate: 1200 },
    { name: "Mehmet Kaya", role: "Makine Operatörü", dailyRate: 900 },
    { name: "Ayşe Demir", role: "Kalite Kontrol Uzmanı", dailyRate: 1000 },
    { name: "Elif Çetin", role: "Paketleme Sorumlusu", dailyRate: 700 },
    { name: "Hasan Arslan", role: "Lojistik Sorumlusu", dailyRate: 850 }
];

const defaultBacklog = [
    { key: "MT-1", summary: "Hammadde Kontrol Sürecinin Tamamlanması", priority: "Yüksek", sp: 3, sprint: "Sprint 1", status: "Done" },
    { key: "MT-2", summary: "Üretim Hattının Hazırlanması", priority: "Orta", sp: 2, sprint: "Sprint 1", status: "Done" },
    { key: "MT-3", summary: "Maske Gövdesinin Üretilmesi", priority: "Kritik", sp: 8, sprint: "Sprint 1", status: "In Progress" },
    { key: "MT-4", summary: "Kalite Kontrol Testlerinin Yapılması", priority: "Yüksek", sp: 5, sprint: "Sprint 2", status: "To Do" },
    { key: "MT-5", summary: "Paketleme Sürecinin Tamamlanması", priority: "Orta", sp: 3, sprint: "Sprint 2", status: "To Do" },
    { key: "MT-6", summary: "Sevkiyat Hazırlığının Yapılması", priority: "Düşük", sp: 2, sprint: "Sprint 2", status: "To Do" }
];

const defaultRisks = [
    { id: "R-1", title: "Hammadde Sevkiyat Gecikmesi", probability: "Orta", impact: "Yüksek", mitigation: "Alternatif yerel tedarikçiler belirlendi ve ön sözleşme yapıldı.", status: "Yönetiliyor" },
    { id: "R-2", title: "Ultrasonik Kaynak Makinesi Arızası", probability: "Düşük", impact: "Kritik", mitigation: "Makine üreticisiyle 7/24 teknik servis ve yedek parça garantisi yapıldı.", status: "Yönetiliyor" },
    { id: "R-3", title: "Kalite Standartları Sapması (Fire Artışı)", probability: "Düşük", impact: "Yüksek", mitigation: "Hattın kritik kontrol noktalarında saatlik numune kontrolü yapılmaktadır.", status: "Açık" },
    { id: "R-4", title: "Paketleme Personeli Yetersizliği", probability: "Orta", impact: "Düşük", mitigation: "Diğer departmanlardan 2 personel paketleme eğitimi aldı, yedeklendi.", status: "Kapatıldı" }
];

// Load from LocalStorage or use Defaults
function initData() {
    // Check version migration to load the new hierarchical defaults
    if (localStorage.getItem('masktrack_data_version') !== CURRENT_DATA_VERSION) {
        localStorage.removeItem('masktrack_tasks');
        localStorage.removeItem('masktrack_team');
        localStorage.removeItem('masktrack_backlog');
        localStorage.removeItem('masktrack_risks');
        localStorage.setItem('masktrack_data_version', CURRENT_DATA_VERSION);
    }

    if (localStorage.getItem('masktrack_tasks')) {
        tasks = JSON.parse(localStorage.getItem('masktrack_tasks'));
    } else {
        tasks = [...defaultTasks];
        saveToLocalStorage('tasks');
    }

    if (localStorage.getItem('masktrack_team')) {
        team = JSON.parse(localStorage.getItem('masktrack_team'));
    } else {
        team = [...defaultTeam];
        saveToLocalStorage('team');
    }

    if (localStorage.getItem('masktrack_backlog')) {
        backlog = JSON.parse(localStorage.getItem('masktrack_backlog'));
    } else {
        backlog = [...defaultBacklog];
        saveToLocalStorage('backlog');
    }

    if (localStorage.getItem('masktrack_risks')) {
        risks = JSON.parse(localStorage.getItem('masktrack_risks'));
    } else {
        risks = [...defaultRisks];
        saveToLocalStorage('risks');
    }
}

function saveToLocalStorage(type) {
    if (type === 'tasks' || !type) localStorage.setItem('masktrack_tasks', JSON.stringify(tasks));
    if (type === 'team' || !type) localStorage.setItem('masktrack_team', JSON.stringify(team));
    if (type === 'backlog' || !type) localStorage.setItem('masktrack_backlog', JSON.stringify(backlog));
    if (type === 'risks' || !type) localStorage.setItem('masktrack_risks', JSON.stringify(risks));
}

// --- APP ROUTING & TAB NAVIGATION ---
document.addEventListener('DOMContentLoaded', () => {
    initData();
    initTheme();
    setupNavigation();
    updateDashboardUI();
    renderAllViews();
    
    // Set Header Date
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    document.getElementById('header-date').innerText = new Date().toLocaleDateString('tr-TR', options);
});

// --- THEME MANAGEMENT (DARK / LIGHT) ---
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Load saved preference or check system settings
    const savedTheme = localStorage.getItem('masktrack_theme_mode');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('masktrack_theme_mode', isDark ? 'dark' : 'light');
        
        // Re-render views to update charts/SVG styles
        renderAllViews();
    });
}

function setupNavigation() {
    const menuButtons = document.querySelectorAll('#sidebar-menu button');
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle sidebar button active states
            menuButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle page content panels
            document.querySelectorAll('.tab-content').forEach(p => p.classList.add('hidden'));
            document.getElementById(`tab-${targetTab}`).classList.remove('hidden');
            
            activeTab = targetTab;
            
            // Refresh visualizations when tabs switch
            renderAllViews();
        });
    });
}

function renderAllViews() {
    if (activeTab === 'dashboard') {
        updateDashboardUI();
        renderCharts();
    } else if (activeTab === 'gantt') {
        renderGanttChart();
    } else if (activeTab === 'tasks') {
        renderTasksTable();
    } else if (activeTab === 'team') {
        renderTeamPage();
    } else if (activeTab === 'budget') {
        renderBudgetPage();
    } else if (activeTab === 'kanban') {
        renderKanbanBoard();
    } else if (activeTab === 'risk') {
        renderRiskTable();
    } else if (activeTab === 'milestones') {
        renderMilestones();
    } else if (activeTab === 'production') {
        renderProductionPage();
    } else if (activeTab === 'backlog') {
        renderBacklogTable();
    }
}

// --- SCHEDULING & CRITICAL PATH METHOD (CPM) ALGORITHM ---
function computeSchedule() {
    // Topologically sort tasks based on WBS IDs
    let resolved = [];
    let visited = {};
    let tempVisited = {};
    
    const childTasks = tasks.filter(t => !t.isParent);
    const parentTasks = tasks.filter(t => t.isParent);
    
    function visit(taskId) {
        if (tempVisited[taskId]) return; // Cycle guard
        if (!visited[taskId]) {
            tempVisited[taskId] = true;
            let task = childTasks.find(t => t.id === taskId);
            if (task && task.dependency && task.dependency !== 'Yok') {
                visit(task.dependency);
            }
            tempVisited[taskId] = false;
            visited[taskId] = true;
            resolved.push(taskId);
        }
    }
    
    childTasks.forEach(t => visit(t.id));
    
    // Build map
    let scheduledMap = {};
    tasks.forEach(t => {
        scheduledMap[t.id] = {
            ...t,
            es: 0,
            ee: 0,
            ls: 0,
            le: 0,
            slack: 0,
            isCritical: false,
            successors: []
        };
    });
    
    // Forward Pass on leaf tasks
    resolved.forEach(id => {
        let t = scheduledMap[id];
        if (!t) return;
        if (t.dependency && t.dependency !== 'Yok' && scheduledMap[t.dependency]) {
            let dep = scheduledMap[t.dependency];
            t.es = dep.ee;
            dep.successors.push(id);
        } else {
            t.es = 0;
        }
        t.ee = t.es + Number(t.duration);
    });
    
    // Rollup Early Start & End for Parent tasks
    parentTasks.forEach(p => {
        let children = childTasks.filter(c => c.parentId === p.id);
        if (children.length > 0) {
            let esValues = children.map(c => scheduledMap[c.id].es);
            let eeValues = children.map(c => scheduledMap[c.id].ee);
            let pScheduled = scheduledMap[p.id];
            pScheduled.es = Math.min(...esValues);
            pScheduled.ee = Math.max(...eeValues);
            pScheduled.duration = pScheduled.ee - pScheduled.es;
        }
    });
    
    // Find project end duration
    let projectDuration = 0;
    Object.values(scheduledMap).forEach(t => {
        if (t.ee > projectDuration) {
            projectDuration = t.ee;
        }
    });
    
    // Backward Pass on leaf tasks
    for (let i = resolved.length - 1; i >= 0; i--) {
        let id = resolved[i];
        let t = scheduledMap[id];
        if (!t) continue;
        
        if (t.successors.length === 0) {
            t.le = projectDuration;
        } else {
            let minLs = Infinity;
            t.successors.forEach(succId => {
                let succ = scheduledMap[succId];
                if (succ && succ.ls < minLs) {
                    minLs = succ.ls;
                }
            });
            t.le = minLs;
        }
        t.ls = t.le - Number(t.duration);
        t.slack = t.ls - t.es;
        t.isCritical = t.slack <= 0.001;
    }
    
    // Rollup Late Start, End and Criticality for Parent tasks
    parentTasks.forEach(p => {
        let children = childTasks.filter(c => c.parentId === p.id);
        if (children.length > 0) {
            let lsValues = children.map(c => scheduledMap[c.id].ls);
            let leValues = children.map(c => scheduledMap[c.id].le);
            let pScheduled = scheduledMap[p.id];
            pScheduled.ls = Math.min(...lsValues);
            pScheduled.le = Math.max(...leValues);
            pScheduled.slack = pScheduled.ls - pScheduled.es;
            pScheduled.isCritical = children.some(c => scheduledMap[c.id].isCritical);
        }
    });
    
    // Return final computed tasks in catalog order
    let finalScheduledList = tasks.map(t => scheduledMap[t.id]);
    return {
        scheduledTasks: finalScheduledList,
        projectDuration
    };
}

function formatOffsetTime(daysOffset, isEnd = false) {
    if (isEnd) {
        return `Gün ${Math.max(1, daysOffset)}`;
    }
    return `Gün ${daysOffset + 1}`;
}

// --- ANA SAYFA (DASHBOARD) CALCULATIONS & CHARTS ---
let stagesChartInstance = null;
let teamChartInstance = null;

function updateDashboardUI() {
    const { scheduledTasks, projectDuration } = computeSchedule();
    
    // 1. KPI Toplam Proje Süresi
    document.getElementById('kpi-duration').innerText = `${projectDuration} Gün`;
    
    // 2. KPI Üretim Aşamaları (Parent Tasks)
    const parentStagesCount = tasks.filter(t => t.isParent).length;
    document.getElementById('kpi-stages').innerText = `${parentStagesCount} Aşama`;
    
    // 3. KPI Toplam Görev ve Tamamlananlar (Leaf Tasks only)
    const leafTasks = tasks.filter(t => !t.isParent);
    const totalTasksCount = leafTasks.length;
    const completedCount = leafTasks.filter(t => t.status === 'Tamamlandı').length;
    document.getElementById('kpi-tasks').innerText = `${totalTasksCount} Görev`;
    document.getElementById('kpi-tasks-completed').innerText = completedCount;
    
    // 4. KPI Toplam Bütçe (Leaf Tasks only)
    // Calculate team costs: (personnel total working days * daily wage)
    let totalBudget = 0;
    team.forEach(member => {
        let memberDays = tasks
            .filter(t => !t.isParent && t.assignee === member.name)
            .reduce((sum, t) => sum + Number(t.duration), 0);
        let memberCost = memberDays * member.dailyRate;
        totalBudget += memberCost;
    });
    
    document.getElementById('kpi-budget').innerText = `₺${Math.round(totalBudget).toLocaleString('tr-TR')}`;
}

function renderCharts() {
    const { scheduledTasks } = computeSchedule();
    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#e4e4e7' : '#0f172a'; // zinc-200 or slate-900
    const gridColor = isDark ? '#27272a' : '#f1f5f9'; // zinc-800 or slate-100
    
    // Chart 1: Üretim Aşamaları Görev Süreleri ve Durumu (Parent Tasks Only)
    const parentScheduledTasks = scheduledTasks.filter(t => t.isParent);
    const stageLabels = parentScheduledTasks.map(t => t.name);
    const stageDurations = parentScheduledTasks.map(t => t.duration);
    const stageColors = parentScheduledTasks.map(t => {
        if (t.status === 'Tamamlandı') return '#10b981'; // Emerald
        if (t.status === 'Devam Ediyor') return '#3b82f6'; // Blue
        return isDark ? '#3f3f46' : '#cbd5e1'; // Zinc-700 or Slate light
    });

    const ctxStages = document.getElementById('chart-stages').getContext('2d');
    if (stagesChartInstance) {
        stagesChartInstance.destroy();
    }
    stagesChartInstance = new Chart(ctxStages, {
        type: 'bar',
        data: {
            labels: stageLabels,
            datasets: [{
                label: 'Süre (Gün)',
                data: stageDurations,
                backgroundColor: stageColors,
                borderRadius: 6,
                borderWidth: 0,
                barThickness: 20
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            const index = context.dataIndex;
                            const t = parentScheduledTasks[index];
                            return `Durum: ${t.status}\nSorumlu: ${t.assignee}\nKritik Yol: ${t.isCritical ? 'Evet' : 'Hayır'}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    title: { display: true, text: 'Gün', color: textColor, font: { family: 'Outfit', weight: 'bold' } },
                    ticks: { color: textColor, font: { family: 'Outfit' } }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: textColor, font: { family: 'Outfit' } }
                }
            }
        }
    });

    // Chart 2: Ekip Efor ve Maliyet Dağılımı (Leaf Tasks Only)
    const totalDaysAll = tasks.filter(t => !t.isParent).reduce((sum, t) => sum + Number(t.duration), 0);
    const teamStats = team.map(member => {
        let days = tasks
            .filter(t => !t.isParent && t.assignee === member.name)
            .reduce((sum, t) => sum + Number(t.duration), 0);
        let effortPct = totalDaysAll > 0 ? (days / totalDaysAll) * 100 : 0;
        let cost = days * member.dailyRate;
        return {
            name: member.name,
            role: member.role,
            effort: Math.round(effortPct),
            cost: Math.round(cost)
        };
    });

    const teamLabels = teamStats.map(s => s.name);
    const teamEfforts = teamStats.map(s => s.effort);
    const teamCosts = teamStats.map(s => s.cost);

    const ctxTeam = document.getElementById('chart-team').getContext('2d');
    if (teamChartInstance) {
        teamChartInstance.destroy();
    }
    teamChartInstance = new Chart(ctxTeam, {
        type: 'bar',
        data: {
            labels: teamLabels,
            datasets: [
                {
                    label: 'Efor Dağılımı (%)',
                    data: teamEfforts,
                    backgroundColor: 'rgba(59, 130, 246, 0.85)', // Blue
                    borderColor: '#2563eb',
                    borderWidth: 1,
                    borderRadius: 4,
                    yAxisID: 'yEffort',
                    barThickness: 15
                },
                {
                    label: 'Maliyet (₺)',
                    data: teamCosts,
                    backgroundColor: 'rgba(239, 68, 68, 0.85)', // Red
                    borderColor: '#dc2626',
                    borderWidth: 1,
                    borderRadius: 4,
                    yAxisID: 'yCost',
                    barThickness: 15
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: textColor, font: { family: 'Outfit' } }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: textColor, font: { family: 'Outfit' } }
                },
                yEffort: {
                    type: 'linear',
                    position: 'left',
                    title: { display: true, text: 'Efor (%)', color: textColor, font: { family: 'Outfit', weight: 'bold' } },
                    min: 0,
                    max: 100,
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                },
                yCost: {
                    type: 'linear',
                    position: 'right',
                    title: { display: true, text: 'Maliyet (₺)', color: textColor, font: { family: 'Outfit', weight: 'bold' } },
                    min: 0,
                    ticks: { color: textColor },
                    grid: { drawOnChartArea: false } // Only show grid lines for left axis
                }
            }
        }
    });
}

// --- GANTT ZAMAN TÜNELİ RENDERING (SVG BASED WBS SPLIT-PANE) ---
window.toggleGanttParent = function(id) {
    let task = tasks.find(t => t.id === id);
    if (task) {
        task.collapsed = !task.collapsed;
        saveToLocalStorage('tasks');
        renderGanttChart();
    }
};

function setupGanttScrollSync() {
    const leftPanel = document.getElementById('gantt-left-panel');
    const bodyViewport = document.getElementById('gantt-body-viewport');
    const headerViewport = document.getElementById('gantt-header-viewport');
    
    if (!leftPanel || !bodyViewport || !headerViewport) return;
    
    // Reset handlers to avoid leaks
    bodyViewport.onscroll = null;
    leftPanel.onwheel = null;
    
    // Sync viewport scrolls
    bodyViewport.addEventListener('scroll', () => {
        leftPanel.scrollTop = bodyViewport.scrollTop;
        headerViewport.scrollLeft = bodyViewport.scrollLeft;
    });

    // Capture wheel over WBS tree to scroll timeline body
    leftPanel.addEventListener('wheel', (e) => {
        bodyViewport.scrollTop += e.deltaY;
        e.preventDefault();
    }, { passive: false });
}

function renderGanttChart() {
    const { scheduledTasks, projectDuration } = computeSchedule();
    
    // Determine WBS expand/collapse visibility
    let visibleTasks = [];
    let collapsedParents = {};
    
    scheduledTasks.forEach(t => {
        if (t.isParent) {
            collapsedParents[t.id] = t.collapsed;
        }
    });

    scheduledTasks.forEach(t => {
        if (t.isParent) {
            visibleTasks.push(t);
        } else {
            if (!collapsedParents[t.parentId]) {
                visibleTasks.push(t);
            }
        }
    });

    // 1. RENDER LEFT PANEL: HIERARCHICAL TREE (WBS)
    const leftRowsContainer = document.getElementById('gantt-left-rows');
    if (leftRowsContainer) {
        leftRowsContainer.innerHTML = '';
        visibleTasks.forEach(task => {
            const row = document.createElement('div');
            row.style.height = '40px';
            row.style.borderLeft = `3px solid ${task.color}`;
            row.className = `gantt-left-row select-none`;
            
            // Toggle caret chevron
            let arrowIcon = '';
            if (task.isParent) {
                arrowIcon = task.collapsed
                    ? `<button onclick="toggleGanttParent('${task.id}')" class="mr-1.5 w-4 h-4 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white transition"><i class="fa-solid fa-caret-right text-xs" style="color: ${task.color}"></i></button>`
                    : `<button onclick="toggleGanttParent('${task.id}')" class="mr-1.5 w-4 h-4 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white transition"><i class="fa-solid fa-caret-down text-xs" style="color: ${task.color}"></i></button>`;
            } else {
                arrowIcon = `<span class="w-4 h-4 mr-1.5 inline-block shrink-0"></span>`;
            }

            // Indent
            let indent = '';
            if (!task.isParent) {
                indent = `<span class="w-4 inline-block shrink-0"></span>`;
            }

            // Bullet Point next to name
            const bullet = `<span class="w-1.5 h-1.5 rounded-full mr-2.5 shrink-0" style="background-color: ${task.color}"></span>`;

            row.innerHTML = `
                <div class="flex items-center w-full truncate">
                    ${arrowIcon}
                    ${indent}
                    ${bullet}
                    <span class="truncate tracking-wide" style="color: ${task.isParent ? task.color : 'var(--text-main)'}; font-weight: ${task.isParent ? '700' : '400'}" title="${task.id} ${task.name}">
                        ${task.name}
                    </span>
                    ${!task.isParent ? `<span class="ml-auto text-slate-400 font-semibold text-[10px] pr-2 shrink-0">${task.duration}g</span>` : ''}
                </div>
            `;
            leftRowsContainer.appendChild(row);
        });
    }

    // 2. DIMENSION METRICS (Daily Scale, 60 Days max)
    const rowHeight = 40;
    const dayWidth = 18;
    const totalDays = 60;
    const totalWidth = totalDays * dayWidth;
    const bodyHeight = visibleTasks.length * rowHeight;
    
    // 3. RENDER RIGHT HEADER SVG (5-day column headers G1-5, G6-10...)
    const headerViewport = document.getElementById('gantt-header-viewport');
    if (headerViewport) {
        headerViewport.innerHTML = '';
        
        const headerSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        headerSvg.setAttribute("width", totalWidth);
        headerSvg.setAttribute("height", 40);
        headerSvg.setAttribute("viewBox", `0 0 ${totalWidth} 40`);
        headerSvg.setAttribute("class", "gantt-svg select-none");
        
        // Background
        const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        bg.setAttribute("width", totalWidth);
        bg.setAttribute("height", 40);
        bg.setAttribute("fill", "var(--gantt-header-bg)");
        headerSvg.appendChild(bg);

        // 5-day headers
        const colWidth = 5 * dayWidth;
        const totalColumns = 12; // 12 columns of 5 days = 60 days
        
        for (let i = 0; i < totalColumns; i++) {
            const startX = i * colWidth;
            
            // Grid separator
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", startX);
            line.setAttribute("y1", 0);
            line.setAttribute("x2", startX);
            line.setAttribute("y2", 40);
            line.setAttribute("stroke", "var(--gantt-border)");
            line.setAttribute("stroke-width", "1");
            headerSvg.appendChild(line);

            // Label
            const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
            label.setAttribute("x", startX + colWidth / 2);
            label.setAttribute("y", 24);
            label.setAttribute("text-anchor", "middle");
            label.setAttribute("fill", "var(--gantt-text-muted)");
            label.setAttribute("class", "text-[10px] font-bold");
            label.textContent = `G${i * 5 + 1}-${i * 5 + 5}`;
            headerSvg.appendChild(label);
        }

        // Final boundary line
        const finalLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        finalLine.setAttribute("x1", totalWidth);
        finalLine.setAttribute("y1", 0);
        finalLine.setAttribute("x2", totalWidth);
        finalLine.setAttribute("y2", 40);
        finalLine.setAttribute("stroke", "var(--gantt-border)");
        finalLine.setAttribute("stroke-width", "1");
        headerSvg.appendChild(finalLine);

        headerViewport.appendChild(headerSvg);
    }

    // 4. RENDER RIGHT BODY SVG (flat capsule bars, no dependency lines)
    const bodyWrapper = document.getElementById('gantt-chart-wrapper');
    if (bodyWrapper) {
        bodyWrapper.innerHTML = '';
        
        const bodySvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        bodySvg.setAttribute("width", totalWidth);
        bodySvg.setAttribute("height", bodyHeight);
        bodySvg.setAttribute("viewBox", `0 0 ${totalWidth} ${bodyHeight}`);
        bodySvg.setAttribute("class", "gantt-svg select-none");

        const gridGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        // Vertical lines (at 5-day intervals)
        const colWidth = 5 * dayWidth;
        for (let i = 0; i <= 12; i++) {
            const x = i * colWidth;
            const gridLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
            gridLine.setAttribute("x1", x);
            gridLine.setAttribute("y1", 0);
            gridLine.setAttribute("x2", x);
            gridLine.setAttribute("y2", bodyHeight);
            gridLine.setAttribute("class", "gantt-grid-line");
            gridLine.setAttribute("stroke", "var(--gantt-border)");
            gridGroup.appendChild(gridLine);
        }

        // Horizontal rows
        visibleTasks.forEach((task, idx) => {
            const y = idx * rowHeight;
            const rowBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rowBg.setAttribute("x", 0);
            rowBg.setAttribute("y", y);
            rowBg.setAttribute("width", totalWidth);
            rowBg.setAttribute("height", rowHeight);
            rowBg.setAttribute("class", "gantt-row-bg");
            gridGroup.appendChild(rowBg);

            const divider = document.createElementNS("http://www.w3.org/2000/svg", "line");
            divider.setAttribute("x1", 0);
            divider.setAttribute("y1", y + rowHeight);
            divider.setAttribute("x2", totalWidth);
            divider.setAttribute("y2", y + rowHeight);
            divider.setAttribute("stroke", "var(--gantt-border)");
            divider.setAttribute("stroke-width", "0.5");
            gridGroup.appendChild(divider);
        });

        bodySvg.appendChild(gridGroup);

        // Gantt Bars rendering (Solid flat capsule bars)
        const barsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        visibleTasks.forEach((task, idx) => {
            const y = idx * rowHeight;
            const barX = task.es * dayWidth;
            const barW = (task.ee - task.es) * dayWidth;
            
            const barY = y + 12;
            const barH = 16;
            
            const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            bar.setAttribute("x", barX);
            bar.setAttribute("y", barY);
            bar.setAttribute("width", Math.max(8, barW));
            bar.setAttribute("height", barH);
            bar.setAttribute("rx", "8");
            bar.setAttribute("ry", "8");
            bar.setAttribute("fill", task.color);
            bar.setAttribute("class", "gantt-bar");
            
            setupGanttTooltipEvents(bar, task);
            barsGroup.appendChild(bar);
        });

        bodySvg.appendChild(barsGroup);
        bodyWrapper.appendChild(bodySvg);
    }

    setupGanttScrollSync();
}

// Gantt Tooltip Helpers
function setupGanttTooltipEvents(element, task) {
    const tooltip = document.getElementById('gantt-tooltip');
    
    element.addEventListener('mouseenter', (e) => {
        let content = `
            <div class="font-bold border-b border-slate-700 pb-1 mb-1 text-sm">${task.name}</div>
            <div><span class="text-slate-400">Sorumlu:</span> ${task.assignee || '-'}</div>
            <div><span class="text-slate-400">Süre:</span> ${task.duration} Gün</div>
            <div><span class="text-slate-400">Zaman:</span> ${formatOffsetTime(task.es)} - ${formatOffsetTime(task.ee, true)}</div>
            <div><span class="text-slate-400">Durum:</span> <span class="font-semibold text-blue-400">${task.status}</span></div>
            <div><span class="text-slate-400">Kritik Yol:</span> ${task.isCritical ? '<span class="text-red-400 font-bold">Evet</span>' : 'Hayır'}</div>
        `;
        
        tooltip.innerHTML = content;
        tooltip.classList.remove('hidden');
    });

    element.addEventListener('mousemove', (e) => {
        const tooltipW = tooltip.offsetWidth;
        let left = e.pageX + 15;
        let top = e.pageY + 15;
        
        if (left + tooltipW > window.innerWidth) {
            left = e.pageX - tooltipW - 15;
        }
        
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    });

    element.addEventListener('mouseleave', () => {
        tooltip.classList.add('hidden');
    });
}

// --- TÜM GÖREVLER (ALL TASKS CRUD) ---
function renderTasksTable() {
    const { scheduledTasks } = computeSchedule();
    const tbody = document.getElementById('tasks-table-body');
    tbody.innerHTML = '';

    scheduledTasks.forEach((task, idx) => {
        const tr = document.createElement('tr');
        if (task.isParent) {
            tr.className = "bg-slate-50/80 dark:bg-zinc-900/60 font-bold hover:bg-slate-100/80 dark:hover:bg-zinc-800/65 transition duration-150";
        } else {
            tr.className = "hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition duration-150";
        }

        // Status styling
        let statusBadge = '';
        if (task.status === 'Tamamlandı') {
            statusBadge = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>Tamamlandı</span>';
        } else if (task.status === 'Devam Ediyor') {
            statusBadge = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400"><span class="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5 animate-pulse"></span>Devam Ediyor</span>';
        } else {
            statusBadge = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-zinc-850 text-slate-600 dark:text-zinc-400"><span class="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>Bekliyor</span>';
        }

        // Priority styling
        let priorityBadge = '';
        if (task.priority === 'Yüksek') {
            priorityBadge = '<span class="inline-flex items-center text-xs font-bold text-rose-600 dark:text-rose-400"><i class="fa-solid fa-angles-up mr-1 text-[10px]"></i>Yüksek</span>';
        } else if (task.priority === 'Orta') {
            priorityBadge = '<span class="inline-flex items-center text-xs font-bold text-amber-600 dark:text-amber-400"><i class="fa-solid fa-angle-up mr-1 text-[10px]"></i>Orta</span>';
        } else {
            priorityBadge = '<span class="inline-flex items-center text-xs font-bold text-slate-500 dark:text-zinc-400"><i class="fa-solid fa-angle-down mr-1 text-[10px]"></i>Düşük</span>';
        }

        // Milestone point display
        const milestoneIcon = !task.isParent && task.isMilestone 
            ? '<i class="fa-solid fa-diamond text-yellow-500 text-sm" title="Milestone"></i>' 
            : '<span class="text-slate-300 dark:text-zinc-600">-</span>';

        const depTask = tasks.find(t => t.id === task.dependency);
        const depDisplay = task.isParent ? '-' : (depTask ? `${depTask.id} - ${depTask.name}` : (task.dependency === 'Yok' ? 'Yok' : task.dependency));

        const nameDisplay = task.isParent 
            ? `<div class="flex items-center"><i class="fa-solid fa-folder-open text-primary-500 mr-2 text-base"></i> <span class="font-bold text-slate-900 dark:text-zinc-100">${task.name}</span></div>`
            : `<div class="flex items-center pl-6"><i class="fa-solid fa-circle text-[6px] text-slate-400 opacity-60 mr-2.5"></i> <span class="font-medium text-slate-700 dark:text-zinc-300">${task.name}</span></div>`;

        tr.innerHTML = `
            <td class="px-6 py-4">
                ${nameDisplay}
                <div class="text-[11px] text-slate-400 dark:text-zinc-500 mt-1 pl-6">Zaman: ${formatOffsetTime(task.es)} - ${formatOffsetTime(task.ee, true)}</div>
            </td>
            <td class="px-6 py-4 text-slate-600 dark:text-zinc-300 font-medium">${task.assignee || '-'}</td>
            <td class="px-6 py-4 font-semibold text-slate-800 dark:text-zinc-200">${task.duration} Gün</td>
            <td class="px-6 py-4 text-xs font-medium text-slate-500 dark:text-zinc-400">${depDisplay}</td>
            <td class="px-6 py-4 text-center">${milestoneIcon}</td>
            <td class="px-6 py-4">${priorityBadge}</td>
            <td class="px-6 py-4">${statusBadge}</td>
            <td class="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                <button onclick="openTaskModal(${idx})" class="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-primary-600 dark:hover:text-primary-400 transition" title="Düzenle">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onclick="deleteTask(${idx})" class="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-red-600 dark:hover:text-red-400 transition" title="Sil">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Modal Toggle Handlers
function openTaskModal(editIndex = null) {
    const modal = document.getElementById('task-modal');
    const form = document.getElementById('task-form');
    
    // Clear and load drop downs
    const assigneeSelect = document.getElementById('task-assignee');
    assigneeSelect.innerHTML = team.map(member => `<option value="${member.name}">${member.name} (${member.role})</option>`).join('');
    
    const depSelect = document.getElementById('task-dependency');
    const leafTasks = tasks.filter(t => !t.isParent);
    depSelect.innerHTML = '<option value="Yok">Yok (Bağımlılık Yok)</option>' + 
        leafTasks.map(t => `<option value="${t.id}">${t.id} - ${t.name}</option>`).join('');

    // Parent stage selector container
    const parentContainer = document.getElementById('task-parent-container');
    const parentSelect = document.getElementById('task-parent');
    const parentTasks = tasks.filter(t => t.isParent);
    parentSelect.innerHTML = parentTasks.map(t => `<option value="${t.id}">${t.id} - ${t.name}</option>`).join('');

    const task = editIndex !== null ? tasks[editIndex] : null;
    const isParent = task ? task.isParent : false;

    if (editIndex !== null) {
        document.getElementById('task-modal-title').innerText = isParent ? "Ana Görev Grubunu Düzenle" : "Görevi Düzenle";
        document.getElementById('task-edit-index').value = editIndex;
        
        // Pre-fill values
        document.getElementById('task-name').value = task.name;
        document.getElementById('task-assignee').value = task.assignee;
        document.getElementById('task-duration').value = task.duration;
        document.getElementById('task-dependency').value = task.dependency;
        document.getElementById('task-priority').value = task.priority;
        document.getElementById('task-status').value = task.status;
        document.getElementById('task-milestone').checked = task.isMilestone || false;
        
        if (!isParent) {
            parentSelect.value = task.parentId || parentTasks[0]?.id || "";
        }
        
        // Remove self from dependency dropdown
        for (let i = 0; i < depSelect.options.length; i++) {
            if (depSelect.options[i].value === task.id) {
                depSelect.remove(i);
                break;
            }
        }
    } else {
        document.getElementById('task-modal-title').innerText = "Yeni Görev Ekle";
        document.getElementById('task-edit-index').value = "";
        form.reset();
        
        // Default parent selection
        if (parentTasks.length > 0) {
            parentSelect.value = parentTasks[0].id;
        }
    }

    // Disable fields for parent tasks
    document.getElementById('task-duration').disabled = isParent;
    document.getElementById('task-dependency').disabled = isParent;
    document.getElementById('task-milestone').disabled = isParent;
    parentContainer.style.display = isParent ? 'none' : 'block';

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.querySelector('.transform').classList.remove('scale-95');
    }, 50);
}

function closeTaskModal() {
    const modal = document.getElementById('task-modal');
    modal.classList.add('opacity-0');
    modal.querySelector('.transform').classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function saveTask(event) {
    event.preventDefault();
    
    const editIndex = document.getElementById('task-edit-index').value;
    const name = document.getElementById('task-name').value;
    const assignee = document.getElementById('task-assignee').value;
    const duration = Number(document.getElementById('task-duration').value);
    const dependency = document.getElementById('task-dependency').value;
    const priority = document.getElementById('task-priority').value;
    const status = document.getElementById('task-status').value;
    const isMilestone = document.getElementById('task-milestone').checked;
    const parentId = document.getElementById('task-parent').value;

    if (editIndex !== "") {
        // Update existing task
        const oldTask = tasks[editIndex];
        if (oldTask.isParent) {
            // Update parent basic attributes only
            tasks[editIndex] = {
                ...oldTask,
                name,
                assignee,
                priority,
                status
            };
        } else {
            // Update leaf task
            const oldParentId = oldTask.parentId;
            
            let updatedTask = {
                ...oldTask,
                name,
                assignee,
                duration,
                dependency,
                priority,
                status,
                isMilestone
            };
            
            if (parentId !== oldParentId) {
                // Remove task from current array index (re-locate in tree)
                const currentIdx = tasks.findIndex(t => t.id === oldTask.id);
                tasks.splice(currentIdx, 1);
                
                // Set new parent, color
                const parentTask = tasks.find(t => t.id === parentId);
                updatedTask.parentId = parentId;
                updatedTask.color = parentTask ? parentTask.color : "#38bdf8";
                
                // Calculate next sequential WBS sub-ID
                const siblingChildren = tasks.filter(t => t.parentId === parentId);
                let maxSubId = 0;
                siblingChildren.forEach(c => {
                    const parts = c.id.split('.');
                    const subNum = parseInt(parts[parts.length - 1]);
                    if (!isNaN(subNum) && subNum > maxSubId) maxSubId = subNum;
                });
                const oldId = oldTask.id;
                updatedTask.id = `${parentId}.${maxSubId + 1}`;
                
                // Cascade update dependents pointing to old ID
                tasks.forEach(t => {
                    if (t.dependency === oldId) {
                        t.dependency = updatedTask.id;
                    }
                });
                
                // Insert after last child of the new parent (or right after the parent if no children)
                let insertIndex = -1;
                if (siblingChildren.length > 0) {
                    const lastSibling = siblingChildren[siblingChildren.length - 1];
                    insertIndex = tasks.findIndex(t => t.id === lastSibling.id) + 1;
                } else {
                    insertIndex = tasks.findIndex(t => t.id === parentId) + 1;
                }
                
                tasks.splice(insertIndex, 0, updatedTask);
            } else {
                tasks[editIndex] = updatedTask;
            }
        }
    } else {
        // Create new leaf task
        const parentTask = tasks.find(t => t.id === parentId);
        const siblingChildren = tasks.filter(t => t.parentId === parentId);
        
        let maxSubId = 0;
        siblingChildren.forEach(c => {
            const parts = c.id.split('.');
            const subNum = parseInt(parts[parts.length - 1]);
            if (!isNaN(subNum) && subNum > maxSubId) maxSubId = subNum;
        });
        const newId = `${parentId}.${maxSubId + 1}`;
        
        const newTask = {
            id: newId,
            name,
            isParent: false,
            parentId,
            collapsed: false,
            color: parentTask ? parentTask.color : "#38bdf8",
            duration,
            dependency,
            assignee,
            priority,
            status,
            isMilestone
        };
        
        // Insert after last sibling or parent
        let insertIndex = -1;
        if (siblingChildren.length > 0) {
            const lastSibling = siblingChildren[siblingChildren.length - 1];
            insertIndex = tasks.findIndex(t => t.id === lastSibling.id) + 1;
        } else {
            insertIndex = tasks.findIndex(t => t.id === parentId) + 1;
        }
        
        tasks.splice(insertIndex, 0, newTask);
    }

    saveToLocalStorage('tasks');
    closeTaskModal();
    renderTasksTable();
    updateDashboardUI();
}

function deleteTask(index) {
    const taskToDelete = tasks[index];
    if (!taskToDelete) return;
    
    if (taskToDelete.isParent) {
        if (confirm(`"${taskToDelete.name}" bir ana görev grubudur. Bu grubu silerseniz altındaki TÜM alt görevler de silinecektir. Emin misiniz?`)) {
            const childIds = tasks.filter(t => t.parentId === taskToDelete.id).map(t => t.id);
            
            // Filter out parent and children
            tasks = tasks.filter(t => t.id !== taskToDelete.id && t.parentId !== taskToDelete.id);
            
            // Clean up dependencies for other tasks
            tasks.forEach(t => {
                if (childIds.includes(t.dependency)) {
                    t.dependency = "Yok";
                }
            });
            
            saveToLocalStorage('tasks');
            renderTasksTable();
            updateDashboardUI();
        }
    } else {
        if (confirm(`"${taskToDelete.name}" üretim görevini silmek istediğinize emin misiniz?`)) {
            const deletedTaskId = taskToDelete.id;
            
            // Remove the task
            tasks.splice(index, 1);
            
            // Update dependents
            tasks.forEach(t => {
                if (t.dependency === deletedTaskId) {
                    t.dependency = "Yok";
                }
            });
            
            saveToLocalStorage('tasks');
            renderTasksTable();
            updateDashboardUI();
        }
    }
}

// --- PROJE EKİBİ (PROJECT TEAM) PAGE ---
function renderTeamPage() {
    const grid = document.getElementById('team-grid');
    const tbody = document.getElementById('team-summary-table-body');
    
    if (!grid || !tbody) return;
    
    grid.innerHTML = '';
    tbody.innerHTML = '';

    const totalDaysAll = tasks.filter(t => !t.isParent).reduce((sum, t) => sum + Number(t.duration), 0);
    let totalCostSum = 0;

    team.forEach((member, index) => {
        // Calculations
        const memberTasks = tasks.filter(t => !t.isParent && t.assignee === member.name);
        const taskCount = memberTasks.length;
        const memberDays = memberTasks.reduce((sum, t) => sum + Number(t.duration), 0);
        const effortPct = totalDaysAll > 0 ? (memberDays / totalDaysAll) * 100 : 0;
        const totalCost = memberDays * member.dailyRate;
        totalCostSum += totalCost;

        // 1. Render card
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 hover-card flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex items-center space-x-4">
                    <div class="w-14 h-14 bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0">
                        ${member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                        <h4 class="font-bold text-slate-800 dark:text-zinc-200 text-base">${member.name}</h4>
                        <p class="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">${member.role}</p>
                    </div>
                </div>
                
                <div class="mt-6 space-y-3">
                    <div class="flex justify-between items-center text-sm">
                        <span class="text-slate-400 dark:text-zinc-500">Atanan Görev</span>
                        <span class="font-bold text-slate-700 dark:text-zinc-300 bg-slate-50 dark:bg-zinc-850 px-2.5 py-1 rounded-lg">${taskCount} Görev</span>
                    </div>
                    <div class="flex justify-between items-center text-sm">
                        <span class="text-slate-400 dark:text-zinc-500">Efor Yüzdesi</span>
                        <div class="text-right">
                            <span class="font-bold text-slate-700 dark:text-zinc-300">${Math.round(effortPct)}%</span>
                            <div class="w-24 bg-slate-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-1">
                                <div class="bg-primary-600 h-full rounded-full" style="width: ${effortPct}%"></div>
                            </div>
                        </div>
                    </div>
                    <div class="flex justify-between items-center text-sm">
                        <span class="text-slate-400 dark:text-zinc-500">Günlük Ücret</span>
                        <div class="flex items-center space-x-1.5">
                            <span class="text-xs text-slate-400 dark:text-zinc-500">₺</span>
                            <input type="number" value="${member.dailyRate}" onchange="updateDailyRate(${index}, this.value)" class="w-20 px-2 py-1 border border-slate-200 dark:border-zinc-700 rounded-lg text-right font-semibold focus:outline-none focus:ring-1 focus:ring-primary-500 text-sm bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-100">
                        </div>
                    </div>
                </div>
            </div>

            <div class="border-t border-slate-100 dark:border-zinc-800 mt-6 pt-4 flex justify-between items-center">
                <span class="text-xs text-slate-400 dark:text-zinc-500 uppercase font-bold tracking-wider">Maliyet Etkisi</span>
                <span class="font-bold text-slate-800 dark:text-zinc-100 text-lg">₺${Math.round(totalCost).toLocaleString('tr-TR')}</span>
            </div>
        `;
        grid.appendChild(card);

        // 2. Render summary row
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50/50 dark:hover:bg-zinc-800/40 transition duration-150";
        tr.innerHTML = `
            <td class="px-6 py-4 font-bold text-slate-800 dark:text-zinc-200">${member.name}</td>
            <td class="px-6 py-4 text-slate-500 dark:text-zinc-400">${member.role}</td>
            <td class="px-6 py-4 font-semibold text-slate-700 dark:text-zinc-300">₺${member.dailyRate}</td>
            <td class="px-6 py-4 text-center font-semibold text-slate-700 dark:text-zinc-300">${taskCount}</td>
            <td class="px-6 py-4 text-center">
                <span class="font-bold text-slate-800 dark:text-zinc-200">${Math.round(effortPct)}%</span>
                <span class="text-xs text-slate-400 dark:text-zinc-500">(${memberDays}g)</span>
            </td>
            <td class="px-6 py-4 text-right font-extrabold text-slate-900 dark:text-zinc-100">₺${Math.round(totalCost).toLocaleString('tr-TR')}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('team-total-cost-badge').innerText = `Toplam Maliyet: ₺${Math.round(totalCostSum).toLocaleString('tr-TR')}`;
}

function updateDailyRate(index, value) {
    const rate = Number(value);
    if (!isNaN(rate) && rate > 0) {
        team[index].dailyRate = rate;
        saveToLocalStorage('team');
        renderTeamPage();
        updateDashboardUI();
    }
}

// --- JIRA BACKLOG MANAGEMENT ---
function renderBacklogTable() {
    const tbody = document.getElementById('backlog-table-body');
    tbody.innerHTML = '';

    backlog.forEach((item, idx) => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition duration-150";

        // Priority tag style
        let pColor = '';
        if (item.priority === 'Kritik') pColor = 'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-400 font-bold border border-rose-200 dark:border-rose-900/50';
        else if (item.priority === 'Yüksek') pColor = 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 font-semibold';
        else if (item.priority === 'Orta') pColor = 'bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-400 font-medium';
        else pColor = 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300';

        // Status tag style
        let sColor = '';
        if (item.status === 'Done') sColor = 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50';
        else if (item.status === 'In Progress') sColor = 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50';
        else sColor = 'bg-slate-100 dark:bg-zinc-850 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800';

        tr.innerHTML = `
            <td class="px-6 py-4 font-bold text-primary-600 dark:text-primary-400">${item.key}</td>
            <td class="px-6 py-4">
                <span class="font-semibold text-slate-800 dark:text-zinc-200">${item.summary}</span>
            </td>
            <td class="px-6 py-4">
                <span class="px-2.5 py-1 rounded-md text-xs ${pColor}">${item.priority}</span>
            </td>
            <td class="px-6 py-4 text-center font-bold text-slate-800 dark:text-zinc-200">${item.sp} SP</td>
            <td class="px-6 py-4 text-slate-500 dark:text-zinc-400 font-semibold text-xs">${item.sprint}</td>
            <td class="px-6 py-4">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold ${sColor}">${item.status}</span>
            </td>
            <td class="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                <button onclick="openBacklogModal(${idx})" class="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-primary-600 dark:hover:text-primary-400 transition" title="Düzenle">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onclick="deleteBacklog(${idx})" class="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-red-600 dark:hover:text-red-400 transition" title="Sil">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openBacklogModal(editIndex = null) {
    const modal = document.getElementById('backlog-modal');
    const form = document.getElementById('backlog-form');

    if (editIndex !== null) {
        document.getElementById('backlog-modal-title').innerText = "Jira Talebini Düzenle";
        document.getElementById('backlog-edit-index').value = editIndex;
        
        const item = backlog[editIndex];
        document.getElementById('backlog-key').value = item.key;
        document.getElementById('backlog-summary').value = item.summary;
        document.getElementById('backlog-priority').value = item.priority;
        document.getElementById('backlog-sp').value = item.sp;
        document.getElementById('backlog-sprint').value = item.sprint;
        document.getElementById('backlog-status').value = item.status;
    } else {
        document.getElementById('backlog-modal-title').innerText = "Yeni Jira Talebi Ekle";
        document.getElementById('backlog-edit-index').value = "";
        form.reset();
        
        // Auto-generate key
        let maxNum = 0;
        backlog.forEach(item => {
            const num = parseInt(item.key.replace("MT-", ""));
            if (!isNaN(num) && num > maxNum) maxNum = num;
        });
        document.getElementById('backlog-key').value = `MT-${maxNum + 1}`;
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.querySelector('.transform').classList.remove('scale-95');
    }, 50);
}

function closeBacklogModal() {
    const modal = document.getElementById('backlog-modal');
    modal.classList.add('opacity-0');
    modal.querySelector('.transform').classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function saveBacklog(event) {
    event.preventDefault();
    
    const editIndex = document.getElementById('backlog-edit-index').value;
    const key = document.getElementById('backlog-key').value.toUpperCase();
    const summary = document.getElementById('backlog-summary').value;
    const priority = document.getElementById('backlog-priority').value;
    const sp = Number(document.getElementById('backlog-sp').value);
    const sprint = document.getElementById('backlog-sprint').value;
    const status = document.getElementById('backlog-status').value;

    const itemObj = { key, summary, priority, sp, sprint, status };

    if (editIndex !== "") {
        backlog[editIndex] = itemObj;
    } else {
        backlog.push(itemObj);
    }

    saveToLocalStorage('backlog');
    closeBacklogModal();
    renderBacklogTable();
}

function deleteBacklog(index) {
    if (confirm("Bu backlog kaydını silmek istediğinize emin misiniz?")) {
        backlog.splice(index, 1);
        saveToLocalStorage('backlog');
        renderBacklogTable();
    }
}

// --- JIRA BACKLOG EXPORTS (CSV / JSON) ---
function exportBacklog(format) {
    if (backlog.length === 0) {
        alert("Dışa aktarmak için backlog verisi bulunmuyor.");
        return;
    }

    let dataStr = "";
    let filename = `Jira_Backlog_${new Date().toISOString().slice(0,10)}`;
    let mimeType = "";

    if (format === 'json') {
        dataStr = JSON.stringify(backlog, null, 2);
        filename += ".json";
        mimeType = "application/json;charset=utf-8;";
    } else if (format === 'csv') {
        // Headers with Turkish-compatible BOM
        const headers = ["Jira Key", "Summary (Özet)", "Priority (Öncelik)", "Story Points", "Sprint", "Status (Durum)"];
        let csvContent = "\uFEFF"; // UTF-8 BOM so Excel opens Turkish characters correctly
        csvContent += headers.join(";") + "\n";
        
        backlog.forEach(item => {
            const row = [
                item.key,
                `"${item.summary.replace(/"/g, '""')}"`, // escape quotes
                item.priority,
                item.sp,
                `"${item.sprint}"`,
                item.status
            ];
            csvContent += row.join(";") + "\n";
        });
        
        dataStr = csvContent;
        filename += ".csv";
        mimeType = "text/csv;charset=utf-8;";
    }

    // Trigger download
    const blob = new Blob([dataStr], { type: mimeType });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// --- BÜTÇE TAKİBİ (BUDGET TRACKING) PAGE ---
let budgetChartInstance = null;

function renderBudgetPage() {
    const categoriesBudget = [];
    const parentTasks = tasks.filter(t => t.isParent);
    const leafTasks = tasks.filter(t => !t.isParent);
    let totalSpentSum = 0;

    parentTasks.forEach(p => {
        let planned = 0;
        let spent = 0;
        const children = leafTasks.filter(c => c.parentId === p.id);
        
        children.forEach(c => {
            const member = team.find(m => m.name === c.assignee);
            const rate = member ? member.dailyRate : 800;
            const cost = Number(c.duration) * rate;
            
            planned += cost;
            if (c.status === 'Tamamlandı') {
                spent += cost;
            } else if (c.status === 'Devam Ediyor') {
                spent += cost * 0.5;
            }
        });
        
        totalSpentSum += spent;
        categoriesBudget.push({
            name: p.name,
            color: p.color,
            planned: Math.round(planned),
            spent: Math.round(spent)
        });
    });

    // Render categories in the list
    const listContainer = document.getElementById('budget-category-list');
    if (listContainer) {
        listContainer.innerHTML = '';
        categoriesBudget.forEach(cat => {
            const item = document.createElement('div');
            item.className = "flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-zinc-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 px-2 rounded-xl transition duration-150";
            item.innerHTML = `
                <div class="flex items-center space-x-3">
                    <span class="w-3 h-3 rounded-full shrink-0" style="background-color: ${cat.color}"></span>
                    <div>
                        <span class="font-bold text-slate-800 dark:text-zinc-200 text-sm block">${cat.name}</span>
                        <span class="text-xs text-slate-400 dark:text-zinc-500 font-medium">Planlanan: ₺${cat.planned.toLocaleString('tr-TR')}</span>
                    </div>
                </div>
                <span class="font-extrabold text-slate-900 dark:text-zinc-100 text-sm whitespace-nowrap">₺${cat.spent.toLocaleString('tr-TR')}</span>
            `;
            listContainer.appendChild(item);
        });
    }

    // Render total spent
    const totalSpentEl = document.getElementById('budget-total-spent');
    if (totalSpentEl) {
        totalSpentEl.innerText = `₺${Math.round(totalSpentSum).toLocaleString('tr-TR')}`;
    }

    // Render Column chart
    const ctx = document.getElementById('chart-budget-comparison').getContext('2d');
    if (budgetChartInstance) {
        budgetChartInstance.destroy();
    }

    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#cbd5e1' : '#1e293b';
    const gridColor = isDark ? '#1e293b' : '#f1f5f9';

    const labels = categoriesBudget.map(cat => cat.name.split(' ')); 
    const plannedData = categoriesBudget.map(cat => cat.planned);
    const spentData = categoriesBudget.map(cat => cat.spent);

    budgetChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Planlanan Bütçe (₺)',
                    data: plannedData,
                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.8)' : 'rgba(79, 70, 229, 0.85)', // Indigo
                    borderColor: isDark ? '#818cf8' : '#4f46e5',
                    borderWidth: 1,
                    borderRadius: 6,
                    barThickness: 12
                },
                {
                    label: 'Gerçekleşen Harcama (₺)',
                    data: spentData,
                    backgroundColor: isDark ? 'rgba(16, 185, 129, 0.8)' : 'rgba(5, 150, 105, 0.85)', // Emerald
                    borderColor: isDark ? '#34d399' : '#059669',
                    borderWidth: 1,
                    borderRadius: 6,
                    barThickness: 12
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: textColor,
                        font: { family: 'Outfit', size: 10, weight: 'bold' }
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(11, 19, 41, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? '#fff' : '#0f172a',
                    bodyColor: isDark ? '#fff' : '#0f172a',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return ` ${context.dataset.label}: ₺${context.raw.toLocaleString('tr-TR')}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        color: textColor,
                        font: { family: 'Outfit', size: 9 }
                    }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: {
                        color: textColor,
                        font: { family: 'Outfit', size: 9 },
                        callback: function(value) {
                            return '₺' + value.toLocaleString('tr-TR');
                        }
                    }
                }
            }
        }
    });
}

// --- KANBAN BOARD ---
function renderKanbanBoard() {
    const leafTasks = tasks.filter(t => !t.isParent);
    const todoList = document.getElementById('kanban-todo-list');
    const progressList = document.getElementById('kanban-progress-list');
    const doneList = document.getElementById('kanban-done-list');

    if (!todoList || !progressList || !doneList) return;

    todoList.innerHTML = '';
    progressList.innerHTML = '';
    doneList.innerHTML = '';

    let todoCount = 0;
    let progressCount = 0;
    let doneCount = 0;

    leafTasks.forEach(task => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-zinc-850 p-4 rounded-xl border border-slate-200/60 dark:border-zinc-800 shadow-sm flex flex-col justify-between space-y-3 relative hover:shadow-md transition duration-150 animate-fade-in";
        card.style.borderLeft = `4px solid ${task.color}`;

        // Priority class
        let pColor = 'bg-slate-100 dark:bg-zinc-800 text-slate-600';
        if (task.priority === 'Yüksek') pColor = 'bg-rose-50 dark:bg-rose-950/30 text-rose-650 dark:text-rose-400';
        else if (task.priority === 'Orta') pColor = 'bg-amber-50 dark:bg-amber-950/30 text-amber-650 dark:text-amber-405';

        // Move dropdown actions
        const statuses = ['Bekliyor', 'Devam Ediyor', 'Tamamlandı'];
        const moveOptions = statuses.map(s => {
            if (s === task.status) return '';
            return `<button onclick="updateKanbanTaskStatus('${task.id}', '${s}')" class="text-[10px] bg-slate-50 hover:bg-primary-50 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-slate-650 dark:text-zinc-300 font-bold px-2 py-1 rounded border border-slate-200/50 dark:border-zinc-700/50 transition">-> ${s}</button>`;
        }).join(' ');

        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start">
                    <span class="text-[10px] font-bold text-slate-400 dark:text-zinc-500">${task.id}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded ${pColor}">${task.priority}</span>
                </div>
                <h4 class="font-bold text-slate-800 dark:text-zinc-200 text-sm mt-1.5 leading-snug">${task.name}</h4>
                <div class="flex items-center space-x-2 mt-3 text-xs text-slate-450 dark:text-zinc-500">
                    <i class="fa-regular fa-user text-slate-400"></i>
                    <span class="font-medium truncate max-w-[120px]">${task.assignee || '-'}</span>
                </div>
            </div>
            <div class="border-t border-slate-100 dark:border-zinc-800/60 pt-2.5 flex flex-col space-y-2">
                <div class="flex justify-between items-center text-xs">
                    <span class="text-slate-400 dark:text-zinc-500 font-medium">${task.duration} Gün</span>
                    <span class="text-[10px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/30 px-1.5 py-0.5 rounded">${task.isMilestone ? 'Milestone' : 'Görev'}</span>
                </div>
                <div class="flex flex-wrap gap-1.5 pt-1.5 border-t border-slate-50 dark:border-zinc-800/40">
                    ${moveOptions}
                </div>
            </div>
        `;

        if (task.status === 'Bekliyor') {
            todoList.appendChild(card);
            todoCount++;
        } else if (task.status === 'Devam Ediyor') {
            progressList.appendChild(card);
            progressCount++;
        } else if (task.status === 'Tamamlandı') {
            doneList.appendChild(card);
            doneCount++;
        }
    });

    document.getElementById('kanban-todo-count').innerText = todoCount;
    document.getElementById('kanban-progress-count').innerText = progressCount;
    document.getElementById('kanban-done-count').innerText = doneCount;
}

window.updateKanbanTaskStatus = function(taskId, newStatus) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.status = newStatus;
        saveToLocalStorage('tasks');
        renderKanbanBoard();
        updateDashboardUI();
    }
};

// --- RISK REGISTER ---
function renderRiskTable() {
    const tbody = document.getElementById('risk-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';

    risks.forEach((risk, index) => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition duration-150";

        // Probability badge
        let probBadge = '';
        if (risk.probability === 'Yüksek') probBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-red-50 dark:bg-red-950/30 text-red-650 dark:text-red-400">Yüksek</span>';
        else if (risk.probability === 'Orta') probBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 dark:bg-amber-950/30 text-amber-650 dark:text-amber-400">Orta</span>';
        else probBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-650 dark:text-zinc-400">Düşük</span>';

        // Impact badge
        let impBadge = '';
        if (risk.impact === 'Kritik') impBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-455 border border-rose-200/50 dark:border-rose-900/40">Kritik</span>';
        else if (risk.impact === 'Yüksek') impBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400">Yüksek</span>';
        else if (risk.impact === 'Orta') impBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400">Orta</span>';
        else impBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400">Düşük</span>';

        // Status badge
        let statusBadge = '';
        if (risk.status === 'Açık') statusBadge = '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"><span class="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-pulse"></span>Açık</span>';
        else if (risk.status === 'Yönetiliyor') statusBadge = '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400"><span class="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5"></span>Yönetiliyor</span>';
        else statusBadge = '<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-zinc-850 text-slate-650 dark:text-zinc-500"><span class="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>Kapatıldı</span>';

        tr.innerHTML = `
            <td class="px-6 py-4 font-bold text-slate-800 dark:text-zinc-200">${risk.id || ('R-' + (index + 1))}</td>
            <td class="px-6 py-4 font-semibold text-slate-850 dark:text-zinc-200 col-span-2">${risk.title}</td>
            <td class="px-6 py-4">${probBadge}</td>
            <td class="px-6 py-4">${impBadge}</td>
            <td class="px-6 py-4 text-xs font-medium text-slate-500 dark:text-zinc-400 max-w-[220px] truncate" title="${risk.mitigation}">${risk.mitigation}</td>
            <td class="px-6 py-4">${statusBadge}</td>
            <td class="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                <button onclick="openRiskModal(${index})" class="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-primary-600 dark:hover:text-primary-400 transition" title="Düzenle">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onclick="deleteRisk(${index})" class="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-red-600 dark:hover:text-red-400 transition" title="Sil">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.openRiskModal = function(editIndex = null) {
    const modal = document.getElementById('risk-modal');
    const form = document.getElementById('risk-form');

    if (editIndex !== null) {
        document.getElementById('risk-modal-title').innerText = "Riski Düzenle";
        document.getElementById('risk-edit-index').value = editIndex;

        const risk = risks[editIndex];
        document.getElementById('risk-title').value = risk.title;
        document.getElementById('risk-probability').value = risk.probability;
        document.getElementById('risk-impact').value = risk.impact;
        document.getElementById('risk-mitigation').value = risk.mitigation;
        document.getElementById('risk-status').value = risk.status;
    } else {
        document.getElementById('risk-modal-title').innerText = "Yeni Risk Ekle";
        document.getElementById('risk-edit-index').value = "";
        form.reset();
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.querySelector('.transform').classList.remove('scale-95');
    }, 50);
};

window.closeRiskModal = function() {
    const modal = document.getElementById('risk-modal');
    modal.classList.add('opacity-0');
    modal.querySelector('.transform').classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
};

window.saveRisk = function(event) {
    event.preventDefault();

    const editIndex = document.getElementById('risk-edit-index').value;
    const title = document.getElementById('risk-title').value;
    const probability = document.getElementById('risk-probability').value;
    const impact = document.getElementById('risk-impact').value;
    const mitigation = document.getElementById('risk-mitigation').value;
    const status = document.getElementById('risk-status').value;

    const riskObj = { title, probability, impact, mitigation, status };

    if (editIndex !== "") {
        riskObj.id = risks[editIndex].id;
        risks[editIndex] = riskObj;
    } else {
        // Generate Risk Code
        let maxNum = 0;
        risks.forEach(r => {
            const num = parseInt(r.id.replace("R-", ""));
            if (!isNaN(num) && num > maxNum) maxNum = num;
        });
        riskObj.id = `R-${maxNum + 1}`;
        risks.push(riskObj);
    }

    saveToLocalStorage('risks');
    closeRiskModal();
    renderRiskTable();
};

window.deleteRisk = function(index) {
    if (confirm("Bu risk kaydını silmek istediğinize emin misiniz?")) {
        risks.splice(index, 1);
        saveToLocalStorage('risks');
        renderRiskTable();
    }
};

// --- MILESTONES TIMELINE ---
function renderMilestones() {
    const wrapper = document.getElementById('milestones-timeline-wrapper');
    if (!wrapper) return;

    wrapper.innerHTML = '';
    const { scheduledTasks } = computeSchedule();
    const milestoneTasks = scheduledTasks.filter(t => !t.isParent && t.isMilestone);

    if (milestoneTasks.length === 0) {
        wrapper.innerHTML = '<div class="text-center text-slate-400 dark:text-zinc-500 py-6 text-sm">Milestone olarak işaretlenmiş görev bulunmuyor.</div>';
        return;
    }

    // Sort by Early End (EE) day
    milestoneTasks.sort((a, b) => a.ee - b.ee);

    milestoneTasks.forEach((m, idx) => {
        const item = document.createElement('div');
        item.className = "relative pl-6 animate-fade-in";

        // Completed vs waiting styling
        const isCompleted = m.status === 'Tamamlandı';
        let bulletStyle = '';
        let iconStyle = '';
        
        if (isCompleted) {
            bulletStyle = 'bg-emerald-500 border-emerald-650 shadow-[0_0_8px_rgba(16,185,129,0.4)]';
            iconStyle = 'fa-solid fa-check text-white text-[10px]';
        } else {
            bulletStyle = 'bg-slate-200 dark:bg-zinc-800 border-slate-400 dark:border-zinc-700';
            iconStyle = 'fa-solid fa-flag text-slate-400 dark:text-zinc-500 text-[10px]';
        }

        item.innerHTML = `
            <!-- Timeline bullet -->
            <span class="absolute -left-[45px] top-1.5 w-6 h-6 rounded-full border-2 ${bulletStyle} flex items-center justify-center z-10">
                <i class="${iconStyle}"></i>
            </span>
            
            <div class="bg-slate-50 dark:bg-zinc-950/40 p-4 rounded-xl border border-slate-100 dark:border-zinc-850/50 hover:border-primary-500/30 dark:hover:border-primary-500/20 transition duration-150">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                        <span class="text-[10px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/30 px-2.5 py-0.5 rounded-full mr-2">Dönüm Noktası</span>
                        <span class="text-xs font-bold text-slate-400 dark:text-zinc-500">Hedef: Gün ${m.ee}</span>
                        <h4 class="font-extrabold text-slate-800 dark:text-zinc-150 text-base mt-2">${m.name}</h4>
                        <div class="flex items-center space-x-2 mt-2 text-xs text-slate-400 dark:text-zinc-500">
                            <span>Sorumlu: <strong class="text-slate-600 dark:text-zinc-400">${m.assignee || '-'}</strong></span>
                            <span>•</span>
                            <span>Grup: <strong style="color: ${m.color}">${tasks.find(p => p.id === m.parentId)?.name || '-'}</strong></span>
                        </div>
                    </div>
                    <div class="flex items-center sm:self-center">
                        ${isCompleted 
                            ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>Tamamlandı</span>`
                            : `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-150 dark:bg-zinc-850 text-slate-650 dark:text-zinc-400"><span class="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>Bekliyor</span>`
                        }
                    </div>
                </div>
            </div>
        `;
        wrapper.appendChild(item);
    });
}

// --- PRODUCTION STATS & SHOWCASE ---
let baseInventory = {
    spunbond: 150, // rolls
    meltblown: 80,  // rolls
    noseWire: 12000, // meters
    earLoop: 25000  // meters
};

let dailyProductionCount = 45000;
let defectRate = 1.1;

function renderProductionPage() {
    const listContainer = document.getElementById('production-stock-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';

    const stocks = [
        { name: "Non-Woven Spunbond Kumaş", quantity: baseInventory.spunbond, unit: "Rulo", color: "#14b8a6", percent: Math.min(100, Math.round((baseInventory.spunbond / 200) * 100)) },
        { name: "Meltblown Filtre Kumaşı", quantity: baseInventory.meltblown, unit: "Rulo", color: "#a855f7", percent: Math.min(100, Math.round((baseInventory.meltblown / 120) * 100)) },
        { name: "Burun Teli", quantity: baseInventory.noseWire, unit: "Metre", color: "#3b82f6", percent: Math.min(100, Math.round((baseInventory.noseWire / 20000) * 100)) },
        { name: "Kulak Lastiği", quantity: baseInventory.earLoop, unit: "Metre", color: "#f97316", percent: Math.min(100, Math.round((baseInventory.earLoop / 40000) * 100)) }
    ];

    stocks.forEach(st => {
        const item = document.createElement('div');
        item.className = "space-y-1.5 p-3 hover:bg-slate-50 dark:hover:bg-zinc-850/30 rounded-xl transition";
        item.innerHTML = `
            <div class="flex justify-between items-center text-xs">
                <span class="font-bold text-slate-700 dark:text-zinc-300 flex items-center">
                    <span class="w-2.5 h-2.5 rounded-full mr-2" style="background-color: ${st.color}"></span>
                    ${st.name}
                </span>
                <span class="font-bold text-slate-900 dark:text-zinc-150">${st.quantity.toLocaleString('tr-TR')} ${st.unit}</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" style="background-color: ${st.color}; width: ${st.percent}%"></div>
            </div>
        `;
        listContainer.appendChild(item);
    });
}

function simulateProduction() {
    baseInventory.spunbond = Math.max(0, baseInventory.spunbond - Math.round(Math.random() * 5 + 1));
    baseInventory.meltblown = Math.max(0, baseInventory.meltblown - Math.round(Math.random() * 3 + 1));
    baseInventory.noseWire = Math.max(0, baseInventory.noseWire - Math.round(Math.random() * 500 + 100));
    baseInventory.earLoop = Math.max(0, baseInventory.earLoop - Math.round(Math.random() * 1000 + 200));

    dailyProductionCount += Math.round(Math.random() * 2000 + 500);
    defectRate = Math.max(0.5, Number((1.1 + (Math.random() * 0.4 - 0.2)).toFixed(2)));

    renderProductionPage();

    // Dynamically update telemetry data on the page
    const telemetryDefect = document.getElementById('telemetry-defect-rate');
    if (telemetryDefect) {
        telemetryDefect.innerText = `${defectRate}%`;
    }
    const pageInfo = document.getElementById('simulation-page-info');
    if (pageInfo) {
        pageInfo.innerText = `(Son Simülasyon: ${dailyProductionCount.toLocaleString('tr-TR')} Adet, %${defectRate} Fire)`;
    }

    openSimulationModal(dailyProductionCount, defectRate);
}
window.simulateProduction = simulateProduction;

function openSimulationModal(production, defect) {
    const modal = document.getElementById('simulation-modal');
    if (!modal) return;
    const container = modal.querySelector('.transform') || modal.firstElementChild;
    
    const productionEl = document.getElementById('sim-result-production');
    if (productionEl) {
        productionEl.innerText = `${production.toLocaleString('tr-TR')} Adet`;
    }
    const defectEl = document.getElementById('sim-result-defect');
    if (defectEl) {
        defectEl.innerText = `%${defect}`;
    }
    
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        if (container) {
            container.classList.remove('scale-95');
        }
    }, 50);
}
window.openSimulationModal = openSimulationModal;

function closeSimulationModal() {
    const modal = document.getElementById('simulation-modal');
    if (!modal) return;
    const container = modal.querySelector('.transform') || modal.firstElementChild;
    
    modal.classList.add('opacity-0');
    if (container) {
        container.classList.add('scale-95');
    }
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}
window.closeSimulationModal = closeSimulationModal;


