"use client";

import { useCallback, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import MenuItem from "./MenuItem";
import useRegisterModal from "@/app/hooks/useRegisterModal";
import useLoginModal from "@/app/hooks/useLoginModal ";
import { User } from "@prisma/client";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Avatar from "../Avatar";
import useRentModal from "@/app/hooks/useRentModal";
import { useRouter } from "next/navigation";
interface UserMenuProps {
  currentUser?: User | null;
}

const UserMenu: React.FC<UserMenuProps> = ({ currentUser }) => {
  const router = useRouter();
  const loginModal = useLoginModal();
  const registerModal = useRegisterModal();
  const [isOpen, setIsOpen] = useState(false);
  const rentModal = useRentModal();

  const toggleOpen = useCallback(() => {
    setIsOpen((value) => !value);
  }, []);

  const onRent = useCallback(() => {
    if (!currentUser) {
      return loginModal.onOpen();
    }

    rentModal.onOpen();
  }, [currentUser, loginModal, rentModal]);

  return (
    <div className="realtive">
      <div className="flex flex-row items-center gap-3">
        <div
          className="hidden md:block text-sm font-semibold px-3 py-4 rounded full hover:bg-neutral-100 transition cursor-pointer"
          onClick={onRent}
        >
          AirBnb Your Home
        </div>
        <div
          onClick={toggleOpen}
          className="p-4 md:py-1 md:px-2 border-[1px] border-neutral-200 flex flex-row items-center gap-3 rounded-full cursor-pointer hover:shadow-md transition"
        >
          <AiOutlineMenu />
          <div className="Hidden md:block">
            <Avatar src={currentUser?.image} />
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="absolute rounded-xl shadow-sm w-[40vw] md:w-3/4 bg-white overflow-hidden right-0 top-12 text-sm">
          <div className="flex flex-col cursor-pointer ">
            {currentUser ? (
              <>
                <MenuItem
                  onclick={() => router.push("/trips")}
                  label="My Trips"
                />
                <MenuItem
                  onclick={() => router.push("/favorites")}
                  label="My Favorites"
                />
                <MenuItem
                  onclick={() => router.push("/reservations")}
                  label="My Reservations"
                />
                <MenuItem
                  onclick={() => router.push("/properties")}
                  label="My Properties"
                />
                <MenuItem onclick={rentModal.onOpen} label="Airbnb my Home" />
                <hr />
                <MenuItem onclick={() => signOut()} label="Logout" />
              </>
            ) : (
              <>
                <MenuItem onclick={loginModal.onOpen} label="Login" />
                <MenuItem onclick={registerModal.onOpen} label="Sign In" />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
