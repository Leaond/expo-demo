export interface CourseCategory {
  id: number
  name: string
}

export interface CourseUser {
  id: number
  username: string
  nickname: string
  avatar: string
  company: string
}

export interface Course {
  id: number
  name: string
  image: string
  recommended: boolean
  introductory: boolean
  likesCount: number
  chaptersCount: number
  category: CourseCategory
  user: CourseUser
}

export interface CourseListResponse {
  status: boolean
  message: string
  data: {
    courses: Course[]
  }
}

/** 首页接口 GET / 的返回体 */
export interface HomeResponse {
  status: boolean
  message: string
  data: {
    recommendedCourses: Course[]
    likesCourses: Course[]
    introductoryCourses: Course[]
  }
}
