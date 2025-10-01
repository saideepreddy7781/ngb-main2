let data = [
  {
    id: "post1",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "John Doe",
      phoneNumber: "+1234567890",
      image: "@/assets/images/onboarding/1.png",
      bio: "React Native developer",
      address: "123 Main St, Anytown, CA",
      email: "johndoe@example.com",
    },
    body: "How can I implement a real-time chat feature in my React Native app using Firebase? I'm struggling with handling multiple users, message synchronization, and efficient data updates.",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post2",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "Jane Smith",
      phoneNumber: "+9876543210",
      image: "@/assets/images/onboarding/1.png",
      bio: "Frontend developer",
      address: "456 Elm St, Anytown, CA",
      email: "janesmith@example.com",
    },
    body: "I'm trying to create a custom navigation bar in React Native, but I'm having trouble with styling the back button and customizing the title. Any tips or code examples?",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post3",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "John Doe",
      phoneNumber: "+1234567890",
      image: "@/assets/images/onboarding/1.png",
      bio: "React Native developer",
      address: "123 Main St, Anytown, CA",
      email: "johndoe@example.com",
    },
    body: "How can I implement a real-time chat feature in my React Native app using Firebase? I'm struggling with handling multiple users, message synchronization, and efficient data updates.",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post4",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "Jane Smith",
      phoneNumber: "+9876543210",
      image: "@/assets/images/onboarding/1.png",
      bio: "Frontend developer",
      address: "456 Elm St, Anytown, CA",
      email: "janesmith@example.com",
    },
    body: "I'm trying to create a custom navigation bar in React Native, but I'm having trouble with styling the back button and customizing the title. Any tips or code examples?",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post5",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "John Doe",
      phoneNumber: "+1234567890",
      image: "@/assets/images/onboarding/1.png",
      bio: "React Native developer",
      address: "123 Main St, Anytown, CA",
      email: "johndoe@example.com",
    },
    body: "How can I implement a real-time chat feature in my React Native app using Firebase? I'm struggling with handling multiple users, message synchronization, and efficient data updates.",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post6",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "Jane Smith",
      phoneNumber: "+9876543210",
      image: "@/assets/images/onboarding/1.png",
      bio: "Frontend developer",
      address: "456 Elm St, Anytown, CA",
      email: "janesmith@example.com",
    },
    body: "I'm trying to create a custom navigation bar in React Native, but I'm having trouble with styling the back button and customizing the title. Any tips or code examples?",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post7",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "John Doe",
      phoneNumber: "+1234567890",
      image: "@/assets/images/onboarding/1.png",
      bio: "React Native developer",
      address: "123 Main St, Anytown, CA",
      email: "johndoe@example.com",
    },
    body: "How can I implement a real-time chat feature in my React Native app using Firebase? I'm struggling with handling multiple users, message synchronization, and efficient data updates.",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  {
    id: "post8",
    created_at: "2023-11-24T18:27:40Z",
    user: {
      name: "Jane Smith",
      phoneNumber: "+9876543210",
      image: "@/assets/images/onboarding/1.png",
      bio: "Frontend developer",
      address: "456 Elm St, Anytown, CA",
      email: "janesmith@example.com",
    },
    body: "I'm trying to create a custom navigation bar in React Native, but I'm having trouble with styling the back button and customizing the title. Any tips or code examples?",
    file: "@/assets/images/onboarding/1.png",
    comments: [],
  },
  // ... (rest of the posts)
];
export function fetchPosts() {
  return { success: true, data: data };
}

export function fetchPostDetails(postId: string) {
  return {
    success: true,
    data: data.find((post) => {
      return postId == post.id;
    }),
  };
}
