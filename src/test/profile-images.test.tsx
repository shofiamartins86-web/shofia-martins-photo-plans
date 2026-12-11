import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import avatarAsset from "@/assets/shofia-profile-v2.jpg.asset.json";
import coverAsset from "@/assets/shofia-cover-v2.png.asset.json";
import { Route } from "@/routes/index";

describe("Profile images", () => {
  it("loads the original Lovable assets on the profile and in the plan dialog", () => {
    const ProfilePage = Route.options.component!;
    const { container } = render(<ProfilePage />);
    const assetOrigin = "https://shofia-martins-photo-plans.lovable.app";
    const avatarUrl = new URL(avatarAsset.url, assetOrigin).href;
    const coverUrl = new URL(coverAsset.url, assetOrigin).href;
    const imageSources = (element: HTMLElement) =>
      Array.from(element.querySelectorAll("img"), (image) => image.getAttribute("src"));

    expect(imageSources(container)).toEqual([coverUrl, avatarUrl, avatarUrl]);

    fireEvent.click(screen.getByRole("button", { name: /1 mês de acesso/ }));

    expect(imageSources(screen.getByRole("dialog"))).toEqual([coverUrl, avatarUrl]);
  });
});
