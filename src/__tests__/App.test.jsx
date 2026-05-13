import App from "../App";
import ProfileCard from "../components/ProfileCard";
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

test("Check if ProfileCard is visible", () => {
	render(<App/>)

	expect(screen.getByTestId("app-component")).toBeInTheDocument()
})

