import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import CourseCataloguePage from '../pages/CourseCataloguePage';
import CourseDetailsPage from '../pages/CourseDetailsPage';
import BlogListingPage from '../pages/BlogListingPage';
import BlogDetailsPage from '../pages/BlogDetailsPage';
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
    path: '/blog/:slug',
    element: <BlogDetailsPage />,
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
