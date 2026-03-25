"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { shell } from "@/design/layout";
import { RiAddLine } from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

export function AppNavbar() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push(ROUTES.home);
  };

  return (
    <Navbar
      maxWidth="full"
      isBordered={false}
      classNames={{
        base: "sticky top-0 z-50 h-14 sm:h-16 border-b border-default-200/80 bg-white/85 backdrop-blur-md backdrop-saturate-150",
        wrapper: `${shell.wide} w-full`,
      }}
    >
      <NavbarBrand className="grow-0">
        <Link
          href={ROUTES.home}
          className="font-display text-xl font-bold tracking-tight text-primary transition-opacity hover:opacity-90"
        >
          {STRINGS.brand.wordmark}
        </Link>
      </NavbarBrand>

      <NavbarContent justify="end" className="gap-2 sm:gap-3">
        {user ? (
          <>
            <NavbarItem>
              <Button
                as={Link}
                href={ROUTES.post}
                color="primary"
                size="sm"
                radius="lg"
                startContent={<RiAddLine size={ICON.md} />}
                className="px-4 font-semibold shadow-sm"
              >
                {STRINGS.nav.postListing}
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Avatar
                    name={user.name}
                    size="sm"
                    aria-label={STRINGS.nav.accountMenu}
                    className="cursor-pointer bg-primary text-white ring-2 ring-primary/20"
                  />
                </DropdownTrigger>
                <DropdownMenu aria-label="Account">
                  <DropdownItem key="name" isReadOnly className="opacity-70">
                    {user.name}
                  </DropdownItem>
                  <DropdownItem key="listings" as={Link} href={ROUTES.myListings}>
                    {STRINGS.nav.myListings}
                  </DropdownItem>
                  <DropdownItem key="logout" color="danger" onPress={handleLogout}>
                    {STRINGS.nav.logout}
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>
          </>
        ) : (
          <NavbarItem>
            <Button
              as={Link}
              href={ROUTES.login}
              color="primary"
              size="sm"
              radius="lg"
              className="px-5 font-semibold shadow-sm"
            >
              {STRINGS.nav.login}
            </Button>
          </NavbarItem>
        )}
      </NavbarContent>
    </Navbar>
  );
}
