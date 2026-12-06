'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Activity, Bell, CircleUserRound, FileText, LayoutDashboard, Menu, Moon, MoreHorizontal, PanelLeftClose, PanelLeftOpen, Plus, Search, Settings, SlidersHorizontal, Sparkles, Sun, Table2, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import ExampleLanguageToggle from './ExampleLanguageToggle';

type ExampleKind = 'overview' | 'list' | 'settings' | 'single' | 'sidebar';
const pages = [
  ['overview', 'Overview', 'نمای کلی', LayoutDashboard, '/ui-kit/examples/dashboard'],
  ['list', 'List page', 'صفحه فهرست', Table2, '/ui-kit/examples/data-management'],
  ['single', 'Single page', 'صفحه جزئیات', FileText, '/ui-kit/examples/system-activity'],
  ['sidebar', 'Sidebar drawer', 'سایدبار کشویی', PanelLeftOpen, '/ui-kit/examples/chatbot'],
  ['settings', 'Settings', 'تنظیمات', Settings, '/ui-kit/examples/settings'],
] as const;

export default function GenericExample({ kind }: { kind: ExampleKind }) {
  const [persian, setPersian] = useState(false);
  const [guides, setGuides] = useState(false);
  const [collapsed, setCollapsed] = useState(kind === 'sidebar');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    localStorage.setItem('ui-kit-theme', next ? 'dark' : 'light');
  };
  const current = pages.find(([id]) => id === kind)!;
  return <div className={`gx-wrap ${guides ? 'gx-show-guides' : ''}`}>
    <header className="gx-intro"><h1>{persian ? current[2] : current[1]}</h1><div className="gx-example-actions"><ExampleLanguageToggle persian={persian} onChange={setPersian} /><Button variant="outline" onClick={toggleTheme}>{dark?<><Sun/>{persian?'روشن':'Light'}</>:<><Moon/>{persian?'تاریک':'Dark'}</>}</Button><Button variant="outline" onClick={() => setGuides(!guides)}>{guides ? (persian ? 'حذف راهنما' : 'Hide guides') : (persian ? 'راهنما' : 'Guides')}</Button></div></header>
    <div className="gx-spacing-key"><span><b>8</b>{persian ? 'فاصله داخلی' : 'Inline'}</span><span><b>16</b>{persian ? 'فاصله کنترل' : 'Control'}</span><span><b>24</b>{persian ? 'فاصله کارت' : 'Card'}</span><span><b>32</b>{persian ? 'فاصله بخش' : 'Section'}</span></div>
    <section className={`gx-app ${collapsed ? 'gx-collapsed' : ''}`} dir={persian ? 'rtl' : 'ltr'} lang={persian ? 'fa' : 'en'}>
      <aside className={drawerOpen?'is-open':''}><div className="gx-product-mark"><Sparkles /><strong>{collapsed ? '' : 'Orbit'}</strong><Button className="gx-drawer-close" variant="ghost" size="icon" onClick={()=>setDrawerOpen(false)}><X/></Button></div><nav>{pages.map(([id,en,fa,Icon,href])=><Link className={kind===id?'active':''} href={href} key={id} title={persian?fa:en}><Icon /><span>{persian?fa:en}</span></Link>)}</nav><div className="gx-profile"><CircleUserRound /><span><b>{persian?'الکس مورگان':'Alex Morgan'}</b><small>{persian?'مدیر فضای کاری':'Workspace admin'}</small></span></div></aside>
      {drawerOpen&&<button className="gx-app-backdrop" onClick={()=>setDrawerOpen(false)} aria-label="Close menu" />}
      <main><header className="gx-topbar"><Button className="gx-mobile-trigger" variant="ghost" size="icon" onClick={()=>setDrawerOpen(true)} aria-label="Open menu"><Menu/></Button><Button className="gx-collapse-trigger" variant="ghost" size="icon" onClick={()=>setCollapsed(!collapsed)} aria-label="Toggle sidebar">{collapsed?<PanelLeftOpen />:<PanelLeftClose />}</Button><div className="gx-search"><Search /><Input placeholder={persian?'جست‌وجو در فضای کاری…':'Search workspace…'} /></div><Button variant="ghost" size="icon"><Bell /></Button><div className="gx-avatar">AM</div></header><div className="gx-content"><PatternBreadcrumb persian={persian} page={persian?current[2]:current[1]} />{contentFor(kind,persian,collapsed,setCollapsed)}</div></main>
    </section>
  </div>;
}

function PatternBreadcrumb({persian,page}:{persian:boolean;page:string}) { return <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/ui-kit">{persian?'سیستم طراحی':'Design system'}</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>{page}</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>; }
function Head({fa,title,titleFa,action}:{fa:boolean;title:string;titleFa:string;copy:string;copyFa:string;action?:string}) { return <header className="gx-page-head gx-measure" data-space="32"><h2>{fa?titleFa:title}</h2>{action&&<Button><Plus />{fa?'ایجاد':action}</Button>}</header>; }
function contentFor(kind:ExampleKind,fa:boolean,collapsed:boolean,setCollapsed:(v:boolean)=>void){ if(kind==='overview')return <Overview fa={fa}/>; if(kind==='list')return <ListPage fa={fa}/>; if(kind==='settings')return <SettingsPage fa={fa}/>; if(kind==='single')return <SinglePage fa={fa}/>; return <SidebarPage fa={fa} collapsed={collapsed} setCollapsed={setCollapsed}/>; }

function Overview({fa}:{fa:boolean}) { const metrics=fa?[['درآمد کل','۴۸٬۲۹۰ دلار','۱۲٫۴٪+'],['اعضای فعال','۲٬۴۰۸','۸٫۱٪+'],['نرخ تکمیل','۸۴٫۶٪','۳٫۲٪+']]:[['Total revenue','$48,290','+12.4%'],['Active members','2,408','+8.1%'],['Completion rate','84.6%','+3.2%']]; return <><Head fa={fa} title="Workspace overview" titleFa="نمای کلی فضای کاری" copy="Monitor the most important signals in one place." copyFa="مهم‌ترین شاخص‌ها را در یک مکان بررسی کنید." action="Create report"/><div className="gx-metrics gx-measure" data-space="16">{metrics.map(([l,v,d],i)=><article className={i===0?'featured':''} key={l}><span>{l}</span><strong>{v}</strong><small>{d} {fa?'این ماه':'this month'}</small></article>)}</div><div className="gx-dashboard-grid gx-measure" data-space="16"><article className="gx-card gx-chart"><header><div><h3>{fa?'روند رشد':'Growth trend'}</h3><p>{fa?'۱۲ ماه گذشته':'Last 12 months'}</p></div><Button variant="ghost" size="icon"><MoreHorizontal /></Button></header><div className="gx-bars">{[42,55,47,68,61,73,58,82,76,88,79,94].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></article><article className="gx-card gx-progress"><header><div><h3>{fa?'اهداف تیم':'Team goals'}</h3><p>{fa?'پیشرفت فصل جاری':'Current quarter'}</p></div></header>{[[fa?'پژوهش':'Research',72],[fa?'طراحی':'Design',56],[fa?'تحویل':'Delivery',84]].map(([l,v])=><div key={String(l)}><span><b>{l}</b><small>{v}%</small></span><i><em style={{width:`${v}%`}}/></i></div>)}</article></div></>; }

const records=[['REC-1048','Document','Active','Dec 06'],['REC-1047','Collection','Active','Dec 05'],['REC-1046','Template','Draft','Dec 04'],['REC-1045','Document','Active','Dec 03'],['REC-1044','Collection','Archived','Dec 01']];
function ListPage({fa}:{fa:boolean}) { return <><Head fa={fa} title="Records" titleFa="رکوردها" copy="A neutral table pattern for any structured dataset." copyFa="الگوی جدول عمومی برای هر نوع داده ساختاریافته." action="Add record"/><article className="gx-card gx-table-card gx-measure" data-space="24"><div className="gx-table-tools"><div className="gx-search"><Search/><Input placeholder={fa?'جست‌وجوی رکوردها…':'Search records…'}/></div><Button variant="outline"><SlidersHorizontal/>{fa?'فیلتر':'Filter'}</Button></div><div className="gx-table"><table><thead><tr>{(fa?['شناسه','نوع','وضعیت','آخرین تغییر','']:['Record ID','Type','Status','Updated','']).map((x,i)=><th key={`${x}-${i}`}>{x}</th>)}</tr></thead><tbody>{records.map(([id,type,status,date])=><tr key={id}><td><b>{id}</b></td><td>{type}</td><td><Badge variant={status==='Active'?'default':'secondary'}>{status}</Badge></td><td>{date}</td><td><Button variant="ghost" size="icon"><MoreHorizontal/></Button></td></tr>)}</tbody></table></div><Pagination><PaginationContent><PaginationItem><PaginationPrevious /></PaginationItem><PaginationItem><PaginationLink isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink>2</PaginationLink></PaginationItem><PaginationItem><PaginationNext /></PaginationItem></PaginationContent></Pagination></article></>; }

function SettingsPage({fa}:{fa:boolean}) { return <><Head fa={fa} title="Settings" titleFa="تنظیمات" copy="" copyFa=""/><Tabs defaultValue="general" className="gx-settings-tabs"><TabsList><TabsTrigger value="general">{fa?'عمومی':'General'}</TabsTrigger><TabsTrigger value="members">{fa?'اعضا':'Members'}</TabsTrigger><TabsTrigger value="security">{fa?'امنیت':'Security'}</TabsTrigger></TabsList><TabsContent value="general"><article className="gx-card gx-form gx-measure" data-space="24"><header><h3>{fa?'عمومی':'General'}</h3></header><label>{fa?'نام فضای کاری':'Workspace name'}<Input defaultValue={fa?'فضای کاری اوربیت':'Orbit workspace'}/></label><label>{fa?'شناسه فضای کاری':'Workspace handle'}<Input defaultValue="orbit-studio"/></label><footer><Button variant="outline">{fa?'انصراف':'Cancel'}</Button><Button>{fa?'ذخیره':'Save'}</Button></footer></article></TabsContent><TabsContent value="members"><Empty text={fa?'اعضا':'Members'}/></TabsContent><TabsContent value="security"><Empty text={fa?'امنیت':'Security'}/></TabsContent></Tabs></>; }

function SinglePage({fa}:{fa:boolean}) { return <><Head fa={fa} title="Project" titleFa="پروژه" copy="" copyFa=""/><article className="gx-card gx-single gx-measure" data-space="24"><header><div><Badge>{fa?'فعال':'Active'}</Badge><h3>{fa?'بازطراحی تجربه ورود':'Onboarding redesign'}</h3></div><Button variant="outline">{fa?'ویرایش':'Edit'}</Button></header><div className="gx-single-meta"><span>{fa?'مالک':'Owner'}<b>Alex Morgan</b></span><span>{fa?'اعضا':'Members'}<b>8</b></span><span>{fa?'سررسید':'Due'}<b>Dec 18</b></span></div><div className="gx-activity"><header><h3>{fa?'فعالیت':'Activity'}</h3></header>{[fa?'وضعیت تغییر کرد':'Status changed',fa?'فایل اضافه شد':'File added',fa?'اعضا دعوت شدند':'Members invited'].map((x,i)=><div className="gx-event" key={x}><span className={i===0?'accent':''}><Activity/></span><div><b>{x}</b></div><time>{i+1}h</time></div>)}</div></article></>; }
function SidebarPage({fa}:{fa:boolean;collapsed:boolean;setCollapsed:(v:boolean)=>void}) { const [open,setOpen]=useState(false); return <><Head fa={fa} title="Sidebar drawer" titleFa="سایدبار کشویی" copy="" copyFa=""/><article className="gx-card gx-sidebar-demo gx-measure" data-space="24"><div><PanelLeftOpen/><Button onClick={()=>setOpen(true)}>{fa?'بازکردن':'Open drawer'}</Button></div>{open&&<div className="gx-drawer-layer" onClick={()=>setOpen(false)}><aside onClick={e=>e.stopPropagation()}><header><b>{fa?'ناوبری':'Navigation'}</b><Button variant="ghost" size="icon" onClick={()=>setOpen(false)}><PanelLeftClose/></Button></header><nav><button className="active"><LayoutDashboard/>{fa?'نمای کلی':'Overview'}</button><button><Table2/>{fa?'رکوردها':'Records'}</button><button><Settings/>{fa?'تنظیمات':'Settings'}</button></nav></aside></div>}</article></>; }
function Empty({text}:{text:string}) { return <article className="gx-card gx-empty"><Users/><b>{text}</b></article>; }
