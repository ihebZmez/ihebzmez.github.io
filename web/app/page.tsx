import {MotionProvider} from '@/components/motion/MotionProvider'
import {Contact} from '@/components/sections/Contact'
import {Credentials} from '@/components/sections/Credentials'
import {Experience} from '@/components/sections/Experience'
import {Hero} from '@/components/sections/Hero'
import {Projects} from '@/components/sections/Projects'
import {Skills} from '@/components/sections/Skills'
import {getHomeData, getSiteData} from '@/lib/data'
import {getVisibleSections} from '@/lib/sections'

export default async function HomePage() {
  const [{settings, profile}, home] = await Promise.all([getSiteData(), getHomeData()])
  const sections = getVisibleSections(home)
  const indexOf = (id: string) => String(sections.findIndex((section) => section.id === id) + 1).padStart(2, '0')
  const has = (id: string) => sections.some((section) => section.id === id)

  return (
    <>
      <Hero profile={profile} skills={home.skills} hasProjects={has('projects')} />

      {has('experience') ? (
        <Experience
          items={home.experiences}
          index={indexOf('experience')}
          heading={settings?.experienceSection?.heading}
          intro={settings?.experienceSection?.intro}
        />
      ) : null}

      {has('projects') ? (
        <Projects
          projects={home.projects}
          categories={home.categories}
          index={indexOf('projects')}
          heading={settings?.projectsSection?.heading}
          intro={settings?.projectsSection?.intro}
        />
      ) : null}

      {has('skills') ? (
        <Skills
          categories={home.skills}
          index={indexOf('skills')}
          heading={settings?.skillsSection?.heading}
          intro={settings?.skillsSection?.intro}
        />
      ) : null}

      {has('certifications') ? (
        <Credentials
          certifications={home.certifications}
          education={home.education}
          index={indexOf('certifications')}
          heading={settings?.certificationsSection?.heading}
          intro={settings?.certificationsSection?.intro}
        />
      ) : null}

      <Contact profile={profile} settings={settings} index={indexOf('contact')} />

      <MotionProvider />
    </>
  )
}
