package com.jeremykenedy.ionvault;

import java.util.Random;

public final class VaultOptions {
  public static final String[][] SCHEMA = {
    {"palette", "Palette", "titanium", "titanium", "amber", "violet"},
    {"density", "Bay length", "standard", "long", "standard", "short"},
    {"speed", "Motion", "gentle", "slow", "gentle", "flowing"},
    {"brightness", "Lighting", "balanced", "dim", "balanced", "bright"},
    {"geometry", "Tunnel profile", "octagon", "octagon", "square", "round"},
    {"camera", "Camera path", "drift", "centered", "drift", "orbit"},
    {"reflections", "Surface reflection", "polished", "matte", "polished", "mirror"},
    {"material", "Panel material", "steel", "steel", "obsidian", "copper", "chrome"},
    {"fog", "Atmosphere", "subtle", "clear", "subtle", "dense"},
    {"lens", "Field of view", "cinematic", "wide", "cinematic", "tight"},
    {"width", "Passage width", "standard", "narrow", "standard", "wide"},
    {"light_pattern", "Light movement", "chase", "steady", "chase", "breathing"},
    {"rails", "Light rails", "paired", "single", "paired", "triple"},
    {"direction", "Travel direction", "forward", "forward", "reverse"},
    {"frame_rate", "Frame rate", "30", "24", "30", "60"},
    {"resolution", "Render resolution", "balanced", "efficient", "balanced", "hd"}
  };
  public final int palette, density;
  public final float speed, brightness;
  public final int geometry, camera, material, lightPattern, rails, frameRate, resolution;
  public final float reflection, fog, lens, width, direction;

  public VaultOptions(String[] values, Random random, boolean randomize) {
    int[] choice = new int[SCHEMA.length];
    for (int i = 0; i < choice.length; i++)
      choice[i] =
          index(i, randomize ? "random" : i < values.length ? values[i] : SCHEMA[i][2], random);
    palette = choice[0];
    density = choice[1];
    speed = new float[] {0.55f, 1f, 1.55f}[choice[2]];
    brightness = new float[] {.7f, 1f, 1.3f}[choice[3]];
    geometry = choice[4];
    camera = choice[5];
    reflection = new float[] {0f, .5f, .85f}[choice[6]];
    material = choice[7];
    fog = new float[] {.006f, .034f, .065f}[choice[8]];
    lens = new float[] {1f, 1.39f, 1.9f}[choice[9]];
    width = new float[] {.75f, 1f, 1.3f}[choice[10]];
    lightPattern = choice[11];
    rails = choice[12] + 1;
    direction = choice[13] == 0 ? 1 : -1;
    frameRate = new int[] {24, 30, 60}[choice[14]];
    resolution = new int[] {960, 1280, 1920}[choice[15]];
  }

  private static int index(int row, String value, Random random) {
    String[] spec = SCHEMA[row];
    if ("random".equals(value)) return random.nextInt(spec.length - 3);
    for (int i = 3; i < spec.length; i++) if (spec[i].equals(value)) return i - 3;
    return java.util.Arrays.asList(spec).subList(3, spec.length).indexOf(spec[2]);
  }

  public static int row(String key) {
    for (int i = 0; i < SCHEMA.length; i++) if (SCHEMA[i][0].equals(key)) return i;
    return -1;
  }

  public static boolean supported(String key, String value) {
    if ("randomize_all".equals(key)) return "true".equals(value) || "false".equals(value);
    int row = row(key);
    if (row < 0 || value == null) return false;
    if ("random".equals(value)) return true;
    for (int i = 3; i < SCHEMA[row].length; i++) if (SCHEMA[row][i].equals(value)) return true;
    return false;
  }
}
