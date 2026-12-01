import { matchScore } from "@elearning/contracts/search";
import { describe, expect, it } from "vitest";
import { preetiToUnicode } from "../src/modules/media/preeti.js";

describe("Preeti-to-Unicode converter (D-105)", () => {
  it("converts a real NEB Nepali Preeti header while keeping mixed ASCII acronyms", () => {
    const preeti =
      "ljifo sf]8 M ))@! NEB - XII gd'gf k|Zgkq clgjfo{ g]kfnL ljBfyL{x¿n] ;s];Dd cfˆg} zAbdf pQ/ lbg'kg]{ 5";
    const out = preetiToUnicode(preeti);
    expect(out).toBe(
      "विषय कोड ः ००२१ NEB - XII नमुना प्रश्नपत्र अनिवार्य नेपाली विद्यार्थीहरूले सकेसम्म आफ्नै शब्दमा उत्तर दिनुपर्ने छ",
    );
    expect(matchScore("अनिवार्य नेपाली नमुना प्रश्नपत्र", [], [out])).toBe(1);
    expect(matchScore("0021", [], [out])).toBe(1);
  });

  it("handles vowels, conjuncts, short-i before clusters, reph and digits", () => {
    expect(preetiToUnicode("c cf O O{ p pm C P P] cf] cf}")).toBe("अ आ इ ई उ ऊ ऋ ए ऐ ओ औ");
    expect(preetiToUnicode("If q 1")).toBe("क्ष त्र ज्ञ");
    expect(preetiToUnicode("lk|o l:ylt ljZj lIf0f sfo{ kg]{")).toBe("प्रिय स्थिति विश्व क्षिण कार्य पर्ने");
    expect(preetiToUnicode("k|yd km" + "n" + " u08sL")).toBe("प्रथम फल गण्डकी");
    expect(preetiToUnicode(")!@#$%^&*(")).toBe("०१२३४५६७८९");
  });
});
