import { useMemo, useState } from 'react'
import * as Avatar from '@radix-ui/react-avatar'
import * as Dialog from '@radix-ui/react-dialog'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as Select from '@radix-ui/react-select'
import * as Switch from '@radix-ui/react-switch'
import * as RadixTooltip from '@radix-ui/react-tooltip'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, ChevronDown,
  ChevronRight, Command, CreditCard, Download, Ellipsis,
  LayoutDashboard, LifeBuoy, LogOut, Menu, Moon, MoreHorizontal, Package,
  Plus, Search, Settings, ShieldCheck, ShoppingBag, Sparkles, Sun, Users,
  Wallet, X,
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type Section = 'Overview' | 'Customers' | 'Orders' | 'Products' | 'Analytics' | 'Settings'
const navItems: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Customers', icon: Users },
  { label: 'Orders', icon: ShoppingBag },
  { label: 'Products', icon: Package },
  { label: 'Analytics', icon: Activity },
]
const sales = [
  { day: 'Mon', revenue: 4200, orders: 28 }, { day: 'Tue', revenue: 5800, orders: 35 },
  { day: 'Wed', revenue: 4900, orders: 31 }, { day: 'Thu', revenue: 7200, orders: 46 },
  { day: 'Fri', revenue: 6500, orders: 41 }, { day: 'Sat', revenue: 8900, orders: 58 },
  { day: 'Sun', revenue: 7600, orders: 49 },
]
const initialOrders = [
  { id: '#ORD-7291', customer: 'Olivia Rhye', email: 'olivia@example.com', product: 'Minimal Desk Lamp', date: 'Dec 08, 2026', amount: '$248.00', status: 'Completed', initials: 'OR', color: 'lavender' },
  { id: '#ORD-7290', customer: 'Phoenix Baker', email: 'phoenix@example.com', product: 'Canvas Backpack', date: 'Dec 08, 2026', amount: '$129.00', status: 'Processing', initials: 'PB', color: 'peach' },
  { id: '#ORD-7289', customer: 'Lana Steiner', email: 'lana@example.com', product: 'Ceramic Vase Set', date: 'Dec 07, 2026', amount: '$86.50', status: 'Completed', initials: 'LS', color: 'mint' },
  { id: '#ORD-7288', customer: 'Demi Wilkinson', email: 'demi@example.com', product: 'Everyday Tote', date: 'Dec 07, 2026', amount: '$54.00', status: 'Pending', initials: 'DW', color: 'blue' },
  { id: '#ORD-7287', customer: 'Candice Wu', email: 'candice@example.com', product: 'Wireless Headphones', date: 'Dec 06, 2026', amount: '$219.00', status: 'Completed', initials: 'CW', color: 'pink' },
]
const customers = [
  { name: 'Olivia Rhye', email: 'olivia@example.com', orders: 12, spent: '$1,240.00', initials: 'OR', color: 'lavender' },
  { name: 'Phoenix Baker', email: 'phoenix@example.com', orders: 8, spent: '$890.00', initials: 'PB', color: 'peach' },
  { name: 'Lana Steiner', email: 'lana@example.com', orders: 6, spent: '$654.50', initials: 'LS', color: 'mint' },
  { name: 'Demi Wilkinson', email: 'demi@example.com', orders: 4, spent: '$432.00', initials: 'DW', color: 'blue' },
  { name: 'Candice Wu', email: 'candice@example.com', orders: 9, spent: '$1,102.00', initials: 'CW', color: 'pink' },
]
const products = [
  { name: 'Minimal Desk Lamp', category: 'Home & Living', stock: 48, price: '$124.00', sku: 'LMP-001' },
  { name: 'Canvas Backpack', category: 'Accessories', stock: 12, price: '$129.00', sku: 'BAG-014' },
  { name: 'Ceramic Vase Set', category: 'Home & Living', stock: 0, price: '$86.50', sku: 'HOM-032' },
  { name: 'Everyday Tote', category: 'Accessories', stock: 76, price: '$54.00', sku: 'BAG-008' },
]
function App() {
  const [section, setSection] = useState<Section>('Overview')
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState('7 days')
  const [dark, setDark] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [orders, setOrders] = useState(initialOrders)
  const [showNewOrder, setShowNewOrder] = useState(false)
  const [notice, setNotice] = useState('')
  const filteredOrders = useMemo(() => orders.filter(o => [o.id, o.customer, o.product, o.status].join(' ').toLowerCase().includes(query.toLowerCase())), [orders, query])

  const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600) }
  const createOrder = () => {
    setOrders([{ ...initialOrders[1], id: '#ORD-7292', customer: 'Alex Morgan', email: 'alex@example.com', date: 'Dec 08, 2026', status: 'Pending', initials: 'AM' }, ...orders])
    setShowNewOrder(false)
    notify('Demo order created successfully')
  }

  return (
    <div className={dark ? 'app-shell dark' : 'app-shell'}>
      <aside className={mobileOpen ? 'sidebar mobile-open' : 'sidebar'}>
        <div className="brand"><span className="brand-mark"><Command size={19} /></span><span>orbit<span className="brand-light">.admin</span></span><button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="workspace"><div className="workspace-logo">S</div><div className="workspace-copy"><strong>Studio workspace</strong><span>Free plan</span></div><ChevronDown size={15} className="muted-icon"/></div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="nav-list">
          {navItems.map(item => <button key={item.label} className={section === item.label ? 'nav-item active' : 'nav-item'} onClick={() => { setSection(item.label); setMobileOpen(false) }}><item.icon size={18}/><span>{item.label}</span>{item.label === 'Orders' && <span className="nav-count">12</span>}</button>)}
        </nav>
        <div className="nav-label settings-label">PREFERENCES</div>
        <button className={section === 'Settings' ? 'nav-item active' : 'nav-item'} onClick={() => setSection('Settings')}><Settings size={18}/><span>Settings</span></button>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><LifeBuoy size={17}/></div><strong>Need a hand?</strong><p>Visit our help center for tips and guides.</p><button onClick={() => notify('Help center is a demo placeholder')}>Get help <ArrowUpRight size={13}/></button></div>
          <div className="profile-row"><Avatar.Root className="avatar"><Avatar.Fallback>JD</Avatar.Fallback></Avatar.Root><div className="profile-copy"><strong>Jordan Davis</strong><span>jordan@orbit.com</span></div><DropdownMenu.Root><DropdownMenu.Trigger asChild><button className="icon-button" aria-label="Profile menu"><MoreHorizontal size={19}/></button></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="dropdown" sideOffset={8} align="end"><DropdownMenu.Item className="dropdown-item" onSelect={() => setSection('Settings')}><Settings size={15}/> Account settings</DropdownMenu.Item><DropdownMenu.Item className="dropdown-item" onSelect={() => notify('You are viewing a demo account')}><LogOut size={15}/> Sign out</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root></div>
        </div>
      </aside>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><span className="breadcrumb-muted">Workspace</span><ChevronRight size={15} className="muted-icon"/><span className="breadcrumb-current">{section}</span></div>
          <div className="topbar-actions"><div className="search-wrap"><Search size={16}/><input aria-label="Search" placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><RadixTooltip.Provider delayDuration={250}><RadixTooltip.Root><RadixTooltip.Trigger asChild><button className="icon-button theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button></RadixTooltip.Trigger><RadixTooltip.Portal><RadixTooltip.Content className="tooltip-content" sideOffset={8}>Switch appearance</RadixTooltip.Content></RadixTooltip.Portal></RadixTooltip.Root><RadixTooltip.Root><RadixTooltip.Trigger asChild><button className="icon-button notification-button" onClick={() => notify('You’re all caught up!')} aria-label="Notifications"><Bell size={18}/><i/></button></RadixTooltip.Trigger><RadixTooltip.Portal><RadixTooltip.Content className="tooltip-content" sideOffset={8}>Notifications</RadixTooltip.Content></RadixTooltip.Portal></RadixTooltip.Root></RadixTooltip.Provider><Avatar.Root className="avatar top-avatar"><Avatar.Fallback>JD</Avatar.Fallback></Avatar.Root></div>
        </header>
        <div className="page-content">
          {section === 'Overview' && <Overview period={period} setPeriod={setPeriod} orders={filteredOrders} onNew={() => setShowNewOrder(true)} onViewOrders={() => setSection('Orders')} />}
          {section === 'Orders' && <Orders orders={filteredOrders} onNew={() => setShowNewOrder(true)} />}
          {section === 'Customers' && <Customers query={query}/>}
          {section === 'Products' && <Products query={query}/>}
          {section === 'Analytics' && <Analytics />}
          {section === 'Settings' && <SettingsPage dark={dark} setDark={setDark} notify={notify}/>}
          <footer className="footer"><span>© 2026 Orbit Admin. Built for better workflows.</span><span><a href="#docs" onClick={e => { e.preventDefault(); notify('Documentation coming soon') }}>Documentation</a><a href="#support" onClick={e => { e.preventDefault(); notify('Support is a demo placeholder') }}>Support</a><span className="version"><span/> All systems normal</span></span></footer>
        </div>
      </main>
      <Dialog.Root open={showNewOrder} onOpenChange={setShowNewOrder}><Dialog.Portal><Dialog.Overlay className="dialog-overlay"/><Dialog.Content className="dialog-content"><div className="dialog-heading"><div><Dialog.Title>New demo order</Dialog.Title><Dialog.Description>Create a sample order to explore the dashboard.</Dialog.Description></div><Dialog.Close asChild><button className="icon-button"><X size={18}/></button></Dialog.Close></div><div className="dialog-preview"><ShoppingBag size={20}/><div><strong>Canvas Backpack</strong><span>Sample product · $129.00</span></div><strong>$129.00</strong></div><div className="dialog-actions"><Dialog.Close asChild><button className="button button-secondary">Cancel</button></Dialog.Close><button className="button button-primary" onClick={createOrder}>Create order</button></div></Dialog.Content></Dialog.Portal></Dialog.Root>
      {notice && <div className="toast"><ShieldCheck size={17}/>{notice}</div>}
    </div>
  )
}

function PageHeading({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">YOUR BUSINESS AT A GLANCE</div><h1>{title}</h1><p>{description}</p></div>{action}</div>
}
function Overview({ period, setPeriod, orders, onNew, onViewOrders }: { period: string; setPeriod: (v: string) => void; orders: typeof initialOrders; onNew: () => void; onViewOrders: () => void }) {
  return <>
    <PageHeading title="Good morning, Jordan 👋" description="Here’s what’s happening with your store today." action={<button className="button button-primary" onClick={onNew}><Plus size={17}/> Create order</button>}/>
    <div className="welcome-strip"><div className="welcome-icon"><Sparkles size={19}/></div><div><strong>Your store is looking good!</strong><span>You’re up 12.8% in revenue compared to last week. Keep it going.</span></div><button onClick={() => window.scrollTo({top:650,behavior:'smooth'})}>View report <ArrowUpRight size={14}/></button></div>
    <div className="section-toolbar"><div className="section-title">Overview <span className="live-dot"/> <span className="updated-label">Updated just now</span></div><Select.Root value={period} onValueChange={setPeriod}><Select.Trigger className="period-select" aria-label="Chart period"><Select.Value/><Select.Icon><ChevronDown size={13}/></Select.Icon></Select.Trigger><Select.Portal><Select.Content className="select-content" position="popper" sideOffset={6}><Select.Viewport><Select.Item className="select-item" value="7 days"><Select.ItemText>Last 7 days</Select.ItemText></Select.Item><Select.Item className="select-item" value="30 days"><Select.ItemText>Last 30 days</Select.ItemText></Select.Item><Select.Item className="select-item" value="90 days"><Select.ItemText>Last 90 days</Select.ItemText></Select.Item></Select.Viewport></Select.Content></Select.Portal></Select.Root></div>
    <div className="stats-grid">
      <Stat icon={Wallet} label="Total revenue" value="$48,294.00" change="+12.8%" positive note="vs. last period"/>
      <Stat icon={ShoppingBag} label="Total orders" value="1,284" change="+8.2%" positive note="vs. last period"/>
      <Stat icon={Users} label="Total customers" value="8,549" change="+4.6%" positive note="vs. last period"/>
      <Stat icon={CreditCard} label="Avg. order value" value="$37.61" change="-2.4%" positive={false} note="vs. last period"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel revenue-panel"><div className="panel-heading"><div><h2>Revenue over time</h2><p>Track your store’s revenue performance</p></div><DropdownMenu.Root><DropdownMenu.Trigger asChild><button className="button button-quiet">This week <ChevronDown size={14}/></button></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="dropdown" align="end"><DropdownMenu.Item className="dropdown-item">This week</DropdownMenu.Item><DropdownMenu.Item className="dropdown-item">Last week</DropdownMenu.Item><DropdownMenu.Item className="dropdown-item">This month</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root></div><div className="chart-legend"><span><i className="legend-blue"/> Revenue</span><span><i className="legend-gray"/> Previous period</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={sales} margin={{top:12,right:8,left:-18,bottom:0}}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6558d3" stopOpacity={0.18}/><stop offset="100%" stopColor="#6558d3" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:12}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:11}} tickFormatter={v => '$'+v/1000+'k'} ticks={[0,2000,4000,6000,8000,10000]}/><Tooltip contentStyle={{borderRadius:10,border:'1px solid var(--line)',background:'var(--panel)',fontSize:12}} formatter={(v) => ['$'+Number(v).toLocaleString(),'Revenue']}/><Area type="monotone" dataKey="revenue" stroke="#6558d3" strokeWidth={2.5} fill="url(#revenueFill)" activeDot={{r:5,strokeWidth:0}}/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel channel-panel"><div className="panel-heading"><div><h2>Sales by channel</h2><p>Where your orders come from</p></div><button className="icon-button"><Ellipsis size={19}/></button></div><div className="channel-total"><strong>$48,294</strong><span><ArrowUpRight size={14}/> 12.8%</span></div><div className="channel-bars"><div><span>Website <b>64%</b></span><i><em style={{width:'64%'}}/></i></div><div><span>Marketplace <b>24%</b></span><i><em style={{width:'24%',background:'#a69ce9'}}/></i></div><div><span>Social media <b>12%</b></span><i><em style={{width:'12%',background:'#c8c2f2'}}/></i></div></div><div className="channel-foot"><span><i className="dot-purple"/> Website</span><span><i className="dot-lilac"/> Marketplace</span><span><i className="dot-pale"/> Social</span></div></section>
    </div>
    <section className="panel orders-panel"><div className="panel-heading"><div><h2>Recent orders</h2><p>You have {orders.length} orders in this view</p></div><button className="button button-quiet" onClick={onViewOrders}>View all <ArrowUpRight size={14}/></button></div><OrderTable orders={orders.slice(0,5)}/></section>
  </>
}
function Stat({ icon: Icon, label, value, change, positive, note }: { icon: typeof Wallet; label: string; value: string; change: string; positive: boolean; note: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17}/></span></div><div className="stat-value">{value}</div><div className="stat-foot"><span className={positive ? 'change positive' : 'change negative'}>{positive ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {change}</span><span>{note}</span></div></div>
}
function OrderTable({ orders }: { orders: typeof initialOrders }) {
  return <div className="table-scroll"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th/></tr></thead><tbody>{orders.map(o => <tr key={o.id}><td className="order-id">{o.id}</td><td><div className="customer-cell"><span className={'mini-avatar '+o.color}>{o.initials}</span><span><strong>{o.customer}</strong><small>{o.email}</small></span></div></td><td>{o.product}</td><td>{o.date}</td><td className="amount">{o.amount}</td><td><Status status={o.status}/></td><td><button className="icon-button row-more" aria-label={'More actions for '+o.id}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{orders.length === 0 && <div className="empty-state">No matching orders found.</div>}</div>
}
function Status({ status }: { status: string }) { return <span className={'status status-'+status.toLowerCase()}><i/>{status}</span> }
function Orders({ orders, onNew }: { orders: typeof initialOrders; onNew: () => void }) {
  return <><PageHeading title="Orders" description="Manage and track all orders placed in your store." action={<button className="button button-primary" onClick={onNew}><Plus size={17}/> Create order</button>}/><div className="panel full-table-panel"><div className="panel-heading"><div><h2>All orders</h2><p>Recent transactions from your store</p></div><button className="button button-quiet" onClick={() => alert('Demo export: connect a backend to export real data.')}><Download size={15}/> Export</button></div><OrderTable orders={orders}/></div></>
}
function Customers({ query }: { query: string }) {
  const list = customers.filter(c => (c.name+c.email).toLowerCase().includes(query.toLowerCase()))
  return <><PageHeading title="Customers" description="Get to know the people behind your business." action={<button className="button button-primary" onClick={() => alert('Customer creation is a demo placeholder.')}><Plus size={17}/> Add customer</button>}/><div className="stats-grid three-stats"><Stat icon={Users} label="Total customers" value="8,549" change="+4.6%" positive note="vs. last month"/><Stat icon={ShoppingBag} label="Repeat customers" value="2,104" change="+6.1%" positive note="vs. last month"/><Stat icon={Wallet} label="Lifetime value" value="$284.50" change="+2.8%" positive note="vs. last month"/></div><section className="panel full-table-panel"><div className="panel-heading"><div><h2>All customers</h2><p>A list of your store’s customers</p></div><span className="count-pill">{list.length} customers</span></div><div className="table-scroll"><table><thead><tr><th>CUSTOMER</th><th>ORDERS</th><th>TOTAL SPENT</th><th>SEGMENT</th><th/></tr></thead><tbody>{list.map(c=><tr key={c.email}><td><div className="customer-cell"><span className={'mini-avatar '+c.color}>{c.initials}</span><span><strong>{c.name}</strong><small>{c.email}</small></span></div></td><td>{c.orders} orders</td><td className="amount">{c.spent}</td><td><span className="status status-completed"><i/> Returning</span></td><td><button className="icon-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{list.length===0 && <div className="empty-state">No customers match your search.</div>}</div></section></>
}
function Products({ query }: { query: string }) {
  const list = products.filter(p => (p.name+p.category+p.sku).toLowerCase().includes(query.toLowerCase()))
  return <><PageHeading title="Products" description="Manage your catalog, inventory, and pricing." action={<button className="button button-primary" onClick={() => alert('Product creation is a demo placeholder.')}><Plus size={17}/> Add product</button>}/><div className="stats-grid three-stats"><Stat icon={Package} label="Total products" value="248" change="+12" positive note="this month"/><Stat icon={ShieldCheck} label="In stock" value="231" change="+8" positive note="this month"/><Stat icon={Wallet} label="Inventory value" value="$28,490" change="+5.2%" positive note="vs. last month"/></div><section className="panel full-table-panel"><div className="panel-heading"><div><h2>Product catalog</h2><p>Keep track of your product inventory</p></div><span className="count-pill">{list.length} products</span></div><div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>STOCK</th><th>PRICE</th><th/></tr></thead><tbody>{list.map(p=><tr key={p.sku}><td><div className="product-cell"><span className="product-thumb"><Package size={18}/></span><strong>{p.name}</strong></div></td><td className="order-id">{p.sku}</td><td>{p.category}</td><td><span className={p.stock===0?'stock-out':'stock-in'}>{p.stock===0?'Out of stock':p.stock+' units'}</span></td><td className="amount">{p.price}</td><td><button className="icon-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{list.length===0 && <div className="empty-state">No products match your search.</div>}</div></section></>
}
function Analytics() {
  return <><PageHeading title="Analytics" description="Understand your performance and make smarter decisions."/><div className="stats-grid"><Stat icon={Wallet} label="Gross revenue" value="$48,294" change="+12.8%" positive note="vs. last period"/><Stat icon={ShoppingBag} label="Orders placed" value="1,284" change="+8.2%" positive note="vs. last period"/><Stat icon={Users} label="New customers" value="642" change="+4.6%" positive note="vs. last period"/><Stat icon={CreditCard} label="Conversion rate" value="3.24%" change="+0.6%" positive note="vs. last period"/></div><section className="panel revenue-panel analytics-chart"><div className="panel-heading"><div><h2>Revenue performance</h2><p>Daily revenue for the current week</p></div><span className="count-pill">This week</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={sales} margin={{top:12,right:10,left:-15,bottom:0}}><defs><linearGradient id="analyticsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6558d3" stopOpacity={0.18}/><stop offset="100%" stopColor="#6558d3" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'var(--muted)',fontSize:11}} tickFormatter={v=>'$'+v/1000+'k'}/><Tooltip/><Area dataKey="revenue" type="monotone" stroke="#6558d3" strokeWidth={2.5} fill="url(#analyticsFill)"/></AreaChart></ResponsiveContainer></div></section></>
}
function SettingsPage({ dark, setDark, notify }: { dark: boolean; setDark: (v: boolean) => void; notify: (v: string) => void }) {
  return <><PageHeading title="Settings" description="Manage your workspace preferences and account."/><div className="settings-layout"><div className="settings-nav"><button className="selected"><Settings size={16}/> General</button><button onClick={() => notify('Profile settings are a demo placeholder')}><Users size={16}/> Profile</button><button onClick={() => notify('Billing settings are a demo placeholder')}><CreditCard size={16}/> Billing</button></div><section className="panel settings-panel"><h2>Appearance</h2><p>Customize how Orbit Admin looks on your device.</p><div className="setting-row"><div><strong>Dark mode</strong><span>Use a darker color scheme across the dashboard.</span></div><Switch.Root className="radix-switch" checked={dark} onCheckedChange={setDark} aria-label="Toggle dark mode"><Switch.Thumb className="radix-switch-thumb"/></Switch.Root></div><div className="setting-row"><div><strong>Workspace name</strong><span>Studio workspace</span></div><button className="button button-secondary button-small" onClick={() => notify('Workspace editing is a demo placeholder')}>Edit</button></div><div className="setting-row"><div><strong>Email notifications</strong><span>Receive updates about new orders and activity.</span></div><Switch.Root className="radix-switch" defaultChecked aria-label="Toggle email notifications"><Switch.Thumb className="radix-switch-thumb"/></Switch.Root></div></section></div></>
}
export default App
