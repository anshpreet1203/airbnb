import { getCurrentUser } from "../actions/getCurrentUser";
import getReservation from "../actions/getReservations";
import EmptyState from "../components/EmptyState";
import TripsClient from "./TripsClient";

const TripPage = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return <EmptyState title="Unauthorized" subtitle="Please Login" />;
  }

  const reservation = await getReservation({ userId: currentUser.id });
  if (reservation.length === 0) {
    return (
      <EmptyState
        title="No trips Found"
        subtitle="Looks like you havent reserved any trips"
      />
    );
  }
  return (
    <div>
      <TripsClient
        reservations={reservation}
        currentUser={
          currentUser
            ? {
                ...currentUser,
                createdAt: currentUser.createdAt.toISOString(),
                updatedAt: currentUser.updatedAt.toISOString(),
                emailVerified: currentUser.emailVerified
                  ? currentUser.emailVerified.toISOString()
                  : null,
              }
            : null
        }
      />
    </div>
  );
};

export default TripPage;
