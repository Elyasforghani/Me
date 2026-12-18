import { notFound } from 'next/navigation'
import { PROJECTS } from '../../../data/projects'
import ProjectDetail from '../../components/ProjectDetail'
export function generateStaticParams(){return PROJECTS.map(p=>({slug:p.slug}))}
export default async function Page({params}){const {slug}=await params;const project=PROJECTS.find(p=>p.slug===slug);if(!project)notFound();return <ProjectDetail project={project}/>}

export async function generateMetadata({params}){
  const {slug}=await params
  const project=PROJECTS.find(item=>item.slug===slug)
  if(!project) return {}
  const title=project.title
  const description=project.shortDesc
  const images=['/share/'+(slug==='atelier'?'elyas':slug)+'.jpg']
  return {
    title,description,alternates:{canonical:'/works/'+slug},
    openGraph:{title,description,images,type:'website',url:'/works/'+slug},
    twitter:{title,description,images,card:'summary_large_image'}
  }
}
