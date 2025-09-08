import ListingClient from "./ListingClient";
import getReservation from "@/app/actions/getReservations";
import { getCurrentUser } from "@/app/actions/getCurrentUser";
import getLisitngById from "@/app/actions/getListingById";

interface IParams {
  listingId?: string;
}

const ListingPage = async ({ params }: { params: IParams }) => {
  const listing = await getLisitngById(params);
  const currentUserRaw = await getCurrentUser();
  const reservations = await getReservation(params);

  const currentUser = currentUserRaw
    ? {
        ...currentUserRaw,
        createdAt: currentUserRaw.createdAt.toISOString(),
        updatedAt: currentUserRaw.updatedAt.toISOString(),
        emailVerified: currentUserRaw.emailVerified
          ? currentUserRaw.emailVerified.toISOString()
          : null,
      }
    : null;

  if (!listing) {
    return (
      <div>
        <p>Listing not found.</p>
      </div>
    );
  }

  return (
    <div>
      <ListingClient
        listing={listing}
        reservation={reservations}
        currentUser={currentUser}
      />
    </div>
  );
};

export default ListingPage;
