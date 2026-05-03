// ─── KPI Cards ────────────────────────────────────────────────────────────────
export const kpiData = [
  {
    id: 1,
    label: 'Revenus totaux',
    value: '€124 850',
    rawValue: 124850,
    change: '+12.4%',
    trend: 'up',
    trendValue: 12.4,
    icon: 'DollarSign',
    color: 'violet',
    description: 'vs mois dernier',
    sparkline: [40, 55, 48, 62, 70, 65, 78, 82, 88, 95, 102, 112],
  },
  {
    id: 2,
    label: 'Utilisateurs actifs',
    value: '38 492',
    rawValue: 38492,
    change: '+8.7%',
    trend: 'up',
    trendValue: 8.7,
    icon: 'Users',
    color: 'cyan',
    description: 'vs mois dernier',
    sparkline: [20, 28, 25, 32, 38, 35, 40, 42, 44, 41, 46, 50],
  },
  {
    id: 3,
    label: 'Commandes',
    value: '2 847',
    rawValue: 2847,
    change: '-3.2%',
    trend: 'down',
    trendValue: -3.2,
    icon: 'ShoppingCart',
    color: 'amber',
    description: 'vs mois dernier',
    sparkline: [60, 55, 58, 50, 48, 52, 44, 46, 42, 45, 40, 42],
  },
  {
    id: 4,
    label: 'Taux de conversion',
    value: '7.42%',
    rawValue: 7.42,
    change: '+1.8%',
    trend: 'up',
    trendValue: 1.8,
    icon: 'TrendingUp',
    color: 'emerald',
    description: 'vs mois dernier',
    sparkline: [3, 4, 3.5, 5, 4.8, 5.5, 6, 6.2, 6.8, 7, 7.1, 7.42],
  },
]

// ─── Revenue Chart (12 mois) ──────────────────────────────────────────────────
export const revenueData = [
  { month: 'Jan', revenue: 52400, expenses: 34200, profit: 18200 },
  { month: 'Fév', revenue: 61800, expenses: 38500, profit: 23300 },
  { month: 'Mar', revenue: 58200, expenses: 36100, profit: 22100 },
  { month: 'Avr', revenue: 74600, expenses: 42800, profit: 31800 },
  { month: 'Mai', revenue: 82100, expenses: 46200, profit: 35900 },
  { month: 'Jun', revenue: 79400, expenses: 44900, profit: 34500 },
  { month: 'Jul', revenue: 88300, expenses: 49100, profit: 39200 },
  { month: 'Aoû', revenue: 91200, expenses: 51400, profit: 39800 },
  { month: 'Sep', revenue: 97800, expenses: 54600, profit: 43200 },
  { month: 'Oct', revenue: 105400, expenses: 58200, profit: 47200 },
  { month: 'Nov', revenue: 118600, expenses: 62400, profit: 56200 },
  { month: 'Déc', revenue: 124850, expenses: 65800, profit: 59050 },
]

// ─── Traffic Chart (7 jours) ──────────────────────────────────────────────────
export const trafficData = [
  { day: 'Lun', visitors: 4820, pageViews: 12400, sessions: 6100 },
  { day: 'Mar', visitors: 6340, pageViews: 16800, sessions: 8200 },
  { day: 'Mer', visitors: 5780, pageViews: 14900, sessions: 7400 },
  { day: 'Jeu', visitors: 7120, pageViews: 19200, sessions: 9600 },
  { day: 'Ven', visitors: 8450, pageViews: 22100, sessions: 11300 },
  { day: 'Sam', visitors: 3920, pageViews: 9800, sessions: 4800 },
  { day: 'Dim', visitors: 3240, pageViews: 8200, sessions: 4100 },
]

// ─── Donut Chart (catégories) ─────────────────────────────────────────────────
export const donutData = [
  { name: 'Électronique', value: 34, color: '#6366f1' },
  { name: 'Mode & Vêtements', value: 22, color: '#06b6d4' },
  { name: 'Maison & Jardin', value: 18, color: '#8b5cf6' },
  { name: 'Sports & Loisirs', value: 15, color: '#0ea5e9' },
  { name: 'Alimentation', value: 11, color: '#6ee7b7' },
]

// ─── Table Data (20 commandes) ────────────────────────────────────────────────
const statuses = ['Livré', 'En cours', 'En attente', 'Annulé']
const statusColors = {
  'Livré': 'green',
  'En cours': 'blue',
  'En attente': 'yellow',
  'Annulé': 'red',
}

export const tableData = [
  { id: '#ORD-8821', customer: 'Sophie Martin', email: 'sophie.martin@email.com', status: 'Livré', amount: '€ 284.50', date: '03 Jan 2025', category: 'Électronique' },
  { id: '#ORD-8820', customer: 'Thomas Dubois', email: 'thomas.dubois@email.com', status: 'En cours', amount: '€ 97.20', date: '03 Jan 2025', category: 'Mode & Vêtements' },
  { id: '#ORD-8819', customer: 'Emma Leroy', email: 'emma.leroy@email.com', status: 'Livré', amount: '€ 512.00', date: '02 Jan 2025', category: 'Maison & Jardin' },
  { id: '#ORD-8818', customer: 'Lucas Bernard', email: 'lucas.bernard@email.com', status: 'En attente', amount: '€ 63.40', date: '02 Jan 2025', category: 'Alimentation' },
  { id: '#ORD-8817', customer: 'Léa Moreau', email: 'lea.moreau@email.com', status: 'Livré', amount: '€ 189.90', date: '01 Jan 2025', category: 'Sports & Loisirs' },
  { id: '#ORD-8816', customer: 'Mathieu Petit', email: 'mathieu.petit@email.com', status: 'Annulé', amount: '€ 348.00', date: '01 Jan 2025', category: 'Électronique' },
  { id: '#ORD-8815', customer: 'Camille Robert', email: 'camille.robert@email.com', status: 'Livré', amount: '€ 75.60', date: '31 Déc 2024', category: 'Mode & Vêtements' },
  { id: '#ORD-8814', customer: 'Antoine Simon', email: 'antoine.simon@email.com', status: 'En cours', amount: '€ 924.00', date: '31 Déc 2024', category: 'Électronique' },
  { id: '#ORD-8813', customer: 'Inès Dupont', email: 'ines.dupont@email.com', status: 'Livré', amount: '€ 142.30', date: '30 Déc 2024', category: 'Alimentation' },
  { id: '#ORD-8812', customer: 'Hugo Laurent', email: 'hugo.laurent@email.com', status: 'Livré', amount: '€ 289.00', date: '30 Déc 2024', category: 'Sports & Loisirs' },
  { id: '#ORD-8811', customer: 'Chloé Michel', email: 'chloe.michel@email.com', status: 'En attente', amount: '€ 56.80', date: '29 Déc 2024', category: 'Alimentation' },
  { id: '#ORD-8810', customer: 'Alexandre Garcia', email: 'alex.garcia@email.com', status: 'Livré', amount: '€ 1 204.00', date: '29 Déc 2024', category: 'Électronique' },
  { id: '#ORD-8809', customer: 'Juliette Martinez', email: 'juliette.m@email.com', status: 'En cours', amount: '€ 118.50', date: '28 Déc 2024', category: 'Maison & Jardin' },
  { id: '#ORD-8808', customer: 'Nicolas Roux', email: 'nicolas.roux@email.com', status: 'Livré', amount: '€ 445.70', date: '28 Déc 2024', category: 'Sports & Loisirs' },
  { id: '#ORD-8807', customer: 'Manon David', email: 'manon.david@email.com', status: 'Annulé', amount: '€ 88.20', date: '27 Déc 2024', category: 'Mode & Vêtements' },
  { id: '#ORD-8806', customer: 'Théo Bertrand', email: 'theo.bertrand@email.com', status: 'Livré', amount: '€ 367.00', date: '27 Déc 2024', category: 'Électronique' },
  { id: '#ORD-8805', customer: 'Pauline Thomas', email: 'pauline.t@email.com', status: 'Livré', amount: '€ 224.80', date: '26 Déc 2024', category: 'Maison & Jardin' },
  { id: '#ORD-8804', customer: 'Florian Henry', email: 'florian.henry@email.com', status: 'En attente', amount: '€ 699.00', date: '26 Déc 2024', category: 'Électronique' },
  { id: '#ORD-8803', customer: 'Anaïs Lecomte', email: 'anais.lecomte@email.com', status: 'Livré', amount: '€ 134.40', date: '25 Déc 2024', category: 'Alimentation' },
  { id: '#ORD-8802', customer: 'Kevin Blanc', email: 'kevin.blanc@email.com', status: 'Livré', amount: '€ 492.50', date: '25 Déc 2024', category: 'Sports & Loisirs' },
]

export { statusColors }
