import { fireEvent, render } from "@testing-library/react";
import { useArrowKeyNavigation } from "./useArrowKeyNavigation";

const push = vi.fn();
vi.mock("@/core/i18n/navigation", () => ({ useLocalizedPush: () => push }));

function Harness({ prev, next }: { prev?: string | null; next?: string | null }) {
  useArrowKeyNavigation({ prev, next });
  return <input aria-label="field" />;
}

describe("useArrowKeyNavigation", () => {
  beforeEach(() => push.mockClear());

  it("goes to prev on ← and next on →", () => {
    render(<Harness prev="/post-1" next="/post-3" />);
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(push.mock.calls).toEqual([["/post-1"], ["/post-3"]]);
  });

  it("does nothing at the edges", () => {
    render(<Harness prev={null} next="/post-2" />);
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(push).not.toHaveBeenCalled();
  });

  it.each([
    { altKey: true },
    { metaKey: true },
    { ctrlKey: true },
    { shiftKey: true },
    { repeat: true },
  ])("ignores %o", (modifier) => {
    render(<Harness prev="/post-1" next="/post-3" />);
    fireEvent.keyDown(document.body, { key: "ArrowRight", ...modifier });
    expect(push).not.toHaveBeenCalled();
  });

  it("leaves arrows to text fields", () => {
    const { getByLabelText } = render(<Harness prev="/post-1" next="/post-3" />);
    fireEvent.keyDown(getByLabelText("field"), { key: "ArrowRight" });
    expect(push).not.toHaveBeenCalled();
  });
});
