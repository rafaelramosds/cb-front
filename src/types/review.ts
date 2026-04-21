interface ReviewBase {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  bookId: string;
}

export interface Review extends ReviewBase {
  user: {
    id: string;
    username: string;
    avatarUrl: string | null;
  };
  book?: {
    id: string;
    title: string;
    author: string;
    coverUrl: string | null;
  };
}

// Returned by GET /users/me/reviews — includes book, not user
export interface MyReview extends ReviewBase {
  book: {
    id: string;
    title: string;
    author: string;
    coverUrl: string | null;
  };
}
