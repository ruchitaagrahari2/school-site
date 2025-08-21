import { AppointmentForm, CulturalActivities, Facilities, Hero, PopularTeachers, SchoolClasses, TeacherPromo } from "@/components"

const HomeApp = () => {
  return (
    <>
      <Hero />
      <Facilities />
      <CulturalActivities />
      <TeacherPromo />
      <SchoolClasses />
      <AppointmentForm />
      <PopularTeachers/>
    </>
  )
}

export default HomeApp