import React from "react";
import { getCurrentUser } from "../actions/getCurrentUser";
import EmptyState from "../components/EmptyState";
import getReservation from "../actions/getReservations";
import ReservationClient from "./ReservationClient";

const ReservationPage = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return <EmptyState title="Unauthorized" subtitle="Please Login" />;
  }

  const reservations = await getReservation({ authorId: currentUser.id });

  if (reservations.length === 0) {
    return (
      <EmptyState
        title="No reservations found"
        subtitle="Looks like you have ni reservations on your properties"
      />
    );
  }
  return (
    <div>
      {" "}
      <ReservationClient
        reservations={reservations}
        currentUser={{
          ...currentUser,
          createdAt: currentUser.createdAt.toISOString(),
          updatedAt: currentUser.updatedAt.toISOString(),
          emailVerified: currentUser.emailVerified
            ? currentUser.emailVerified.toISOString()
            : null,
        }}
      />
    </div>
  );
};

export default ReservationPage;
