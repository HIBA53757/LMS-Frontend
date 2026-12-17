
import axiosInstance from "./axiosInstance";

export async function loginUser(credentials) {
  const response = await axiosInstance.post("/auth/login", credentials);
  return response.data;
}

export async function getCurrentUser(token) {
  const response = await axiosInstance.get("/profiles/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}

export async function getCourses() {
  const response = await axiosInstance.get("/courses");
  return response.data.data.courses;
}

export async function getCourseById(id) {
  const response = await axiosInstance.get(`/courses/${id}`);
  return response.data.data.course;
}

export async function createCourse(course, token) {
  const response = await axiosInstance.post("/courses", course, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.course;
}

export async function updateCourse(id, course, token) {
  const response = await axiosInstance.patch(`/courses/${id}`, course, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.course;
}

export async function publishCourse(id, token) {
  const response = await axiosInstance.patch(`/courses/${id}/publish`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.course;
}

export async function unpublishCourse(id, token) {
  const response = await axiosInstance.patch(`/courses/${id}/unpublish`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.course;
}

export async function archiveCourse(id, token) {
  const response = await axiosInstance.patch(`/courses/${id}/archived`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.course;
}

export async function getMyEnrollments(token) {
  const response = await axiosInstance.get("/enrollments/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data.enrollments;
}

export async function enrollInCourse(courseId, token) {
  const response = await axiosInstance.post(
    `/enrollments/courses/${courseId}/enroll`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
}

export async function getCourseProgression(courseId, token) {
  const response = await axiosInstance.get(
    `/progress/courses/${courseId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.data;
}

export async function getResourcesByModule(moduleId, token) {
  const response = await axiosInstance.get(
    `/modules/${moduleId}/resources`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.data.resources;
}

export async function getResourceById(resourceId, token) {
  const response = await axiosInstance.get(
    `/progress/resources/${resourceId}/view`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.data.resource;
}

export async function markResourceComplete(resourceId, token) {
  const response = await axiosInstance.post(
    `/progress/resources/${resourceId}/complete`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}

export async function completeModule(moduleId, token) {
  const response = await axiosInstance.post(
    `/progress/modules/${moduleId}/complete`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}

