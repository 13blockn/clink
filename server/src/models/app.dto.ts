export class PostReviewDto {
  constructor(profileId: string, reviewText: string, starRating: number) {
    this.profileId = profileId;
    this.reviewText = reviewText;
    this.starRating = starRating;
  }
  profileId: string;
  reviewText: string;
  starRating: number;
}
