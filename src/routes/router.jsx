import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import CourseCataloguePage from '../pages/CourseCataloguePage';
import CourseDetailsPage from '../pages/CourseDetailsPage';
import BlogListingPage from '../pages/BlogListingPage';
import MyLearningPage from '../pages/MyLearningPage';
import CourseLearningPage from '../pages/CourseLearningPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/courses',
    element: <CourseCataloguePage />,
  },
  {
    path: '/courses/:courseId',
    element: <CourseDetailsPage />,
  },
  {
    path: '/blog',
    element: <BlogListingPage />,
  },
  {
    path: '/my-learning',
    element: <MyLearningPage />,
  },
  {
    path: '/learn/:courseId',
    element: <CourseLearningPage />,
  },
]);

export default router;
