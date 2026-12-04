/* ==========================================================================
   SMA FIN ACTUATION PAGE INTERACTIVITY
   --------------------------------------------------------------------------
   Controls the Static vs. Thermally Actuated Fin SVG schematic + slider.
   ========================================================================== */
(function () {
  "use strict";

  var modeButtons = Array.prototype.slice.call(document.querySelectorAll("[data-fin-mode]"));
  var slider = document.getElementById("sma-progress");
  var sliderVal = document.getElementById("sma-progress-val");

  var finShape = document.getElementById("sma-fin-shape");
  var meltEnv = document.getElementById("sma-melt-env");
  var dispArrow = document.getElementById("sma-disp-arrow");
  var dispLabel = document.getElementById("sma-disp-label");

  var meshTop1 = document.getElementById("mesh-top-1");
  var meshTop2 = document.getElementById("mesh-top-2");
  var meshBot1 = document.getElementById("mesh-bot-1");
  var meshBot2 = document.getElementById("mesh-bot-2");
  var meshBot3 = document.getElementById("mesh-bot-3");

  var roMode = document.getElementById("sma-ro-mode");
  var roPhase = document.getElementById("sma-ro-phase");
  var roMesh = document.getElementById("sma-ro-mesh");
  var roEffect = document.getElementById("sma-ro-effect");

  var currentMode = "sma";

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function renderFinSchematic() {
    var pct = currentMode === "static" ? 0 : Number(slider ? slider.value : 85);
    var t = Math.max(0, Math.min(1, pct / 100));

    if (sliderVal) {
      sliderVal.textContent = currentMode === "static"
        ? "0% (Static Baseline)"
        : pct + "% Actuated";
    }

    // Fin bends downward from horizontal static baseline (y = 114..126)
    var tipX = lerp(386, 370, t);
    var tipY = lerp(114, 198, t);
    var midY = lerp(114, 138, t);
    var thick = 12;

    if (finShape) {
      finShape.setAttribute(
        "d",
        "M 96,114 C 195,114 285," + midY.toFixed(1) + " " + tipX.toFixed(1) + "," + tipY.toFixed(1) +
        " L " + (tipX - 6).toFixed(1) + "," + (tipY + thick * 0.85).toFixed(1) +
        " C 281," + (midY + thick).toFixed(1) + " 193,126 96,126 Z"
      );
      finShape.setAttribute("fill", currentMode === "static" ? "#53636f" : "#c9411c");
    }

    // Smoothly deform surrounding fluid mesh lines downward
    if (meshTop1 && meshTop2 && meshBot1 && meshBot2 && meshBot3) {
      var dTop1 = lerp(0, 5, t);
      var dTop2 = lerp(0, 14, t);
      var dBot1 = lerp(0, 48, t);
      var dBot2 = lerp(0, 32, t);
      var dBot3 = lerp(0, 14, t);

      meshTop1.setAttribute("d", "M 96,64 C 210,64 330," + (64 + dTop1 * 0.5).toFixed(1) + " 445," + (64 + dTop1).toFixed(1) + " L 540," + (64 + dTop1).toFixed(1));
      meshTop2.setAttribute("d", "M 96,92 C 210,92 330," + (92 + dTop2 * 0.5).toFixed(1) + " 445," + (92 + dTop2).toFixed(1) + " L 540," + (92 + dTop2).toFixed(1));
      meshBot1.setAttribute("d", "M 96,154 C 210,154 330," + (154 + dBot1 * 0.5).toFixed(1) + " 445," + (154 + dBot1).toFixed(1) + " L 540," + (154 + dBot1).toFixed(1));
      meshBot2.setAttribute("d", "M 96,196 C 210,196 330," + (196 + dBot2 * 0.5).toFixed(1) + " 445," + (196 + dBot2).toFixed(1) + " L 540," + (196 + dBot2).toFixed(1));
      meshBot3.setAttribute("d", "M 96,242 C 210,242 330," + (242 + dBot3 * 0.5).toFixed(1) + " 445," + (242 + dBot3).toFixed(1) + " L 540," + (242 + dBot3).toFixed(1));
    }

    // Melt envelope expands downward as the fin sweeps down
    if (meltEnv) {
      var envBot = lerp(168, 244, t);
      var envRight = lerp(420, 460, t);
      meltEnv.setAttribute(
        "d",
        "M 96,76 C 225,78 345,82 " + (envRight - 22).toFixed(1) + ",108" +
        " C " + (envRight + 16).toFixed(1) + ",134 " + (envRight + 18).toFixed(1) + "," + (envBot - 24).toFixed(1) + " " + (envRight - 14).toFixed(1) + "," + (envBot - 10).toFixed(1) +
        " C 355," + envBot.toFixed(1) + " 230," + (envBot - 6).toFixed(1) + " 96," + (envBot - 10).toFixed(1) + " Z"
      );
      meltEnv.setAttribute("fill-opacity", lerp(0.11, 0.22, t).toFixed(2));
    }

    // Downward tip deflection arrow
    if (dispArrow && dispLabel) {
      var showArrow = t > 0.08;
      dispArrow.style.display = showArrow ? "" : "none";
      dispLabel.style.display = showArrow ? "" : "none";
      if (showArrow) {
        dispArrow.setAttribute(
          "d",
          "M 392,120 Q 408," + ((120 + tipY) / 2).toFixed(1) + " " + (tipX + 18).toFixed(1) + "," + (tipY - 2).toFixed(1)
        );
        dispLabel.setAttribute("y", ((124 + tipY) / 2).toFixed(1));
      }
    }

    // Update readouts
    if (roMode && roPhase && roMesh && roEffect) {
      if (currentMode === "static") {
        roMode.textContent = "Static Fin Baseline";
        roPhase.textContent = "Rigid / Unactuated";
        roMesh.textContent = "Fixed Static Mesh";
        roEffect.textContent = "Conduction limited to horizontal plane";
      } else if (pct < 15) {
        roMode.textContent = "Thermally Actuated SMA";
        roPhase.textContent = "Cold Martensite (" + pct + "%)";
        roMesh.textContent = "Dynamic Mesh Ready (Zero Strain)";
        roEffect.textContent = "Awaiting transformation threshold";
      } else if (pct < 85) {
        roMode.textContent = "Thermally Actuated SMA";
        roPhase.textContent = "Martensite \u2192 Austenite (" + pct + "%)";
        roMesh.textContent = "Smooth Dynamic Deformation";
        roEffect.textContent = "Fin deflecting into lower PCM";
      } else {
        roMode.textContent = "Thermally Actuated SMA";
        roPhase.textContent = "Full Austenite State (" + pct + "%)";
        roMesh.textContent = "Peak Smooth Mesh Deflection";
        roEffect.textContent = "Extended reach accelerates lower melting";
      }
    }
  }

  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentMode = btn.dataset.finMode;
      modeButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.finMode === currentMode ? "true" : "false");
      });
      if (slider) {
        slider.disabled = currentMode === "static";
        if (currentMode === "sma" && Number(slider.value) === 0) slider.value = "85";
      }
      renderFinSchematic();
    });
  });

  if (slider) {
    slider.addEventListener("input", function () {
      if (currentMode === "static") {
        currentMode = "sma";
        modeButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", b.dataset.finMode === "sma" ? "true" : "false");
        });
      }
      renderFinSchematic();
    });
  }

  renderFinSchematic();
})();
