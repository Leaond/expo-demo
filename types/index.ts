export interface Course {
  name: string;
}

export interface CourseListResponse {
  status: boolean;
  message: string;
  data: {
    courses: Course[];
  };
}
