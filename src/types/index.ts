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
  createdAt: string
  content: string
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

export interface Article {
  id: number
  createdAt: string
  updatedAt: string
  title: string
}

/** 文章列表接口 GET /articles 的返回体 */
export interface ArticleListResponse {
  status: boolean
  message: string
  data: {
    articles: Article[]
    pagination: {
      page: number
      limit: number
      total: number
    }
  }
}

export interface CategoriesResponse {
  status: boolean
  message: string
  data: {
    categories: CourseCategory[]
  }
}

export interface ChaptersResponse {
  id: number
  title: string
  rank: number
  createdAt: string
}

/** 课程详情接口 GET /courses/:id 的返回体 */
export interface CourseDetailResponse {
  status: boolean
  message: string
  data: {
    course: Course
    category: CourseCategory
    user: CourseUser
    chapters: ChaptersResponse[]
  }
}
