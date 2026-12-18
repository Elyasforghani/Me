import { PROJECTS } from '../data/projects'
export default function sitemap(){
  return ['/', '/works', '/about', ...PROJECTS.map(p=>'/works/'+p.slug)]
    .map(path=>({url:'https://elyasforghani.com'+path}))
}
