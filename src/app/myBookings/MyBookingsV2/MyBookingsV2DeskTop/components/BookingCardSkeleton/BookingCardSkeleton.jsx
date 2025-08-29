// BookingCardSkeleton.jsx
import React from "react";
import {
  Box,
  Grid,
  Card,
  Skeleton,
} from "@mui/material";

/**
 * One skeleton card that resembles the “My Bookings” item in your design.
 * Drop it anywhere you would normally render <BookingCard … /> while data is still fetching.
 */
const BookingCardSkeleton = () => (
  <Card sx={{ p: 2, mb: 3, borderRadius: 2 }}>
    <Grid container spacing={2}>
      {/* Car image placeholder */}
      <Grid item xs={12} sm={4} md={3}>
        <Skeleton variant="rectangular" width="100%" height={160} />
      </Grid>

      {/* Right‑hand column: booking details */}
      <Grid item xs={12} sm={8} md={9}>
        {/* Top row: ID, type, category, user name, etc. */}
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Skeleton width={160} height={24} />
            <Skeleton width={120} height={18} />
            <Skeleton width={100} height={18} />
            <Skeleton width={140} height={18} />
            <Skeleton width={100} height={18} />
          </Box>

          {/* Trailing kebab‑menu / status dot area */}
          <Box textAlign="right">
            <Skeleton width={28} height={28} variant="circular" />
          </Box>
        </Box>

        {/* Divider‑ish gap */}
        <Box my={1} />

        {/* Pick‑up & Drop rows */}
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Skeleton width="60%" height={18} />
            <Skeleton width="90%" height={18} />
            <Skeleton width="50%" height={18} />
          </Grid>
          <Grid item xs={6}>
            <Skeleton width="60%" height={18} />
            <Skeleton width="90%" height={18} />
            <Skeleton width="50%" height={18} />
          </Grid>
        </Grid>

        {/* Fare + receipt ‑ aligned right */}
        <Box
          mt={2}
          display="flex"
          justifyContent="flex-end"
          alignItems="flex-end"
          gap={1}
        >
          <Skeleton width={40} height={18} />
          <Skeleton width={80} height={28} />
        </Box>
      </Grid>
    </Grid>
  </Card>
);

export default BookingCardSkeleton;

/* ------------------------------------------------------------------ */


