"use client";

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RestaurantReview } from '@/lib/types';
import { exportToCSV } from '@/lib/csv-export';
import { Download, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface ReviewsTableProps {
  reviews: RestaurantReview[];
  restaurantName: string;
}

const ITEMS_PER_PAGE = 10;

export function ReviewsTable({ reviews, restaurantName }: ReviewsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter reviews
  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        review.author_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.review_text.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    });
  }, [reviews, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredReviews.length / ITEMS_PER_PAGE);
  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when search changes
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleExport = () => {
    exportToCSV(filteredReviews, `${restaurantName}-reviews.csv`);
  };

  const renderStars = (rating: string) => {
    const ratingNum = parseFloat(rating);
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < ratingNum
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const getSentimentBadge = (score: string) => {
    const sentimentScore = parseFloat(score);
    if (sentimentScore >= 0.7) {
      return <Badge className="bg-green-600">Positive</Badge>;
    } else if (sentimentScore >= 0.4) {
      return <Badge variant="secondary">Neutral</Badge>;
    } else {
      return <Badge variant="destructive">Negative</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search reviews by author or text..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="sm:max-w-md"
        />
        <Button onClick={handleExport} variant="outline" className="sm:ml-auto">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Author</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Review</TableHead>
              <TableHead>Sentiment</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedReviews.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No reviews found
                </TableCell>
              </TableRow>
            ) : (
              paginatedReviews.map((review, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {review.author_name}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {renderStars(review.rating)}
                      <span className="text-xs text-muted-foreground">
                        {review.rating}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {review.review_date}
                  </TableCell>
                  <TableCell className="max-w-md">
                    <p className="line-clamp-3 text-sm">{review.review_text}</p>
                    {review.mentioned_topics && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {review.mentioned_topics
                          .split(',')
                          .filter(Boolean)
                          .slice(0, 3)
                          .map((topic) => (
                            <Badge
                              key={topic}
                              variant="outline"
                              className="text-xs"
                            >
                              {topic.trim()}
                            </Badge>
                          ))}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {review.sentiment_score && getSentimentBadge(review.sentiment_score)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{' '}
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredReviews.length)} of{' '}
            {filteredReviews.length} reviews
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
