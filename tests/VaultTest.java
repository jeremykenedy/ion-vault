package com.jeremykenedy.ionvault;

import java.util.Arrays;
import java.util.Random;

public final class VaultTest {
  private static void check(boolean condition) {
    if (!condition) throw new AssertionError();
  }

  public static void main(String[] args) {
    String[] values = new String[VaultOptions.SCHEMA.length];
    for (int row = 0; row < values.length; row++) values[row] = VaultOptions.SCHEMA[row][2];
    VaultOptions defaults = new VaultOptions(values, new Random(1), false);
    check(
        defaults.palette == 0
            && defaults.density == 1
            && defaults.speed == 1
            && defaults.brightness == 1);
    VaultOptions legacy =
        new VaultOptions(new String[] {"amber", "short", "flowing", "dim"}, new Random(2), false);
    check(legacy.palette == 1 && legacy.density == 2 && legacy.speed == 1.55f);
    check(legacy.geometry == 0 && legacy.camera == 1 && legacy.material == 0);
    check(legacy.rails == 2 && legacy.frameRate == 30 && legacy.resolution == 1280);
    check(legacy.width == 1 && legacy.direction == 1 && legacy.reflection == .5f);
    check(!VaultOptions.supported(null, "random"));
    check(!VaultOptions.supported("palette", null));
    check(!VaultOptions.supported("palette", "invalid"));
    check(!VaultOptions.supported("randomize_all", "random"));
    check(VaultOptions.supported("randomize_all", "true"));
    check(VaultOptions.supported("randomize_all", "false"));
    for (int row = 0; row < values.length; row++) {
      String[] spec = VaultOptions.SCHEMA[row];
      check(VaultOptions.row(spec[0]) == row);
      for (int option = 3; option < spec.length; option++) {
        values[row] = spec[option];
        check(VaultOptions.supported(spec[0], values[row]));
        VaultOptions resolved = new VaultOptions(values, new Random(1), false);
        check(resolved.speed > 0 && resolved.brightness > 0);
      }
      values[row] = null;
      VaultOptions fallback = new VaultOptions(values, new Random(1), false);
      check(fallback.speed > 0);
      values[row] = spec[2];
      check(VaultOptions.supported(spec[0], "random"));
    }
    Arrays.fill(values, "random");

    boolean slow = false, fast = false;
    for (int seed = 0; seed < 100; seed++) {
      VaultOptions opts = new VaultOptions(values, new Random(seed * 73), seed % 2 == 0);
      check(opts.palette >= 0 && opts.palette <= 2 && opts.density >= 0 && opts.density <= 2);
      slow |= opts.speed < 1;
      fast |= opts.speed > 1;
    }
    check(slow && fast);
    values[0] = "invalid";
    check(new VaultOptions(values, new Random(5), false).palette == 0);
  }
}
