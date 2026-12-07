const lessons = [
  {
    id: "ecosystem", group: "Start here", title: "The scientific Python ecosystem", short: "The ecosystem",
    time: "8 min", source: "intro/intro.html",
    intro: "Build Python foundations, learn the scientific stack, then apply it to MATLAB-style engineering workflows—from numerical methods and data analysis to signals and control systems.",
    takeaways: ["Python gives you a readable, flexible language for expressing ideas.", "NumPy provides fast arrays; pandas helps organize labelled, tabular data.", "Matplotlib makes plots, while SciPy adds tested routines for scientific tasks.", "The MATLAB workflows section translates familiar MATLAB operations into Python and applies them to engineering problems."],
  },
  {
    id: "python", group: "Using Python", title: "The Python language", short: "Python language",
    time: "12 min", source: "intro/language/python_language.html",
    intro: "Python's readable syntax makes it a practical language for experiments and production alike. A few core ideas—objects, iteration, functions, and modules—go a long way.",
    takeaways: ["Names refer to objects; assignment binds a name rather than copying an object.", "Use for-loops to traverse items and comprehensions for concise transformations.", "Functions package reusable logic and can accept defaults and keyword arguments.", "Import modules to reuse code; keep scripts organized around clear responsibilities."],
  },
  {
    id: "python-workflow", group: "Using Python", title: "Run Python on your computer", short: "Run Python",
    time: "10 min", sourceUrl: "https://docs.python.org/3/tutorial/",
    intro: "Use the interactive prompt for quick experiments, a `.py` script for reusable programs, or a Jupyter notebook when you want code alongside notes and plots. A project environment keeps its packages separate from other projects.",
    takeaways: ["Use the Python prompt to try a small expression and inspect its result.", "Save repeatable work in a `.py` file and run it from a terminal.", "Create one virtual environment per project, then install packages into it.", "Use notebooks for exploration, but move stable workflows into scripts or modules."],
    workflow: [
      { title: "Check Python and create a project environment (Windows PowerShell)", code: "py --version\npy -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1" },
      { title: "Install packages and run a script", code: "python -m pip install numpy scipy matplotlib pandas\npython analysis.py" },
      { title: "Optional: use Jupyter notebooks", code: "python -m pip install jupyterlab\njupyter lab" }
    ]
  },
  {
    id: "python-control", group: "Using Python", title: "Make decisions and repeat work", short: "Conditions & loops",
    time: "12 min", sourceUrl: "https://docs.python.org/3/tutorial/",
    intro: "Programs become useful when they can make decisions and process many values. Combine `if` statements, `for` loops, and lists or dictionaries to turn a clear rule into repeatable work.",
    takeaways: ["Use `if` / `elif` / `else` to express mutually exclusive cases.", "Iterate over values directly; use `enumerate` when you also need an index.", "Build result lists with append or a comprehension when the transformation is simple.", "Use dictionaries to associate a label with a value or count."],
  },
  {
    id: "python-functions", group: "Using Python", title: "Write and debug reusable functions", short: "Functions & errors",
    time: "12 min", sourceUrl: "https://docs.python.org/3/tutorial/",
    intro: "Functions give a program small, testable units with clear inputs and outputs. Validate assumptions, raise specific errors for invalid input, and use tracebacks to locate failures instead of hiding them.",
    takeaways: ["Give functions focused responsibilities and return results rather than only printing them.", "Use parameters for inputs; avoid relying on hidden global state.", "Raise `ValueError` when an argument has the right type but an invalid value.", "Read the final lines of a traceback first, then inspect the relevant values."],
  },
  {
    id: "numpy", group: "Scientific Python", title: "NumPy: numerical data", short: "NumPy arrays",
    time: "15 min", source: "intro/numpy/index.html",
    intro: "NumPy arrays store numerical data in a compact, regular structure. Their shape, data type, and vectorized operations make numerical work both expressive and fast.",
    takeaways: ["An array's shape describes its dimensions; its dtype describes the element type.", "Use slicing and boolean masks to select data without writing Python loops.", "Broadcasting applies operations across compatible shapes.", "Many array operations return views or new arrays—understand when data is copied."],
    example: `x = np.array([[3.0, 4.0], [0.0, 0.0]])
norms = np.linalg.norm(x, axis=1, keepdims=True)
safe_norms = np.where(norms == 0, 1.0, norms)`,
    teaching: {
      why: "An ndarray is not just a list with faster arithmetic. Its shape defines how a mathematical operation maps across dimensions, and its dtype determines how each value is represented. Thinking in shapes first prevents many silent scientific errors.",
      worked: [
        { title: "Start with rows as observations", text: "Each row below is one 2D measurement vector. Its Euclidean length is the square root of the sum of its squared components.", code: "x = np.array([[3., 4.], [0., 0.]])\nnorm = np.sqrt((x * x).sum(axis=1, keepdims=True))  # [[5.], [0.]]" },
        { title: "Normalize without dividing by zero", text: "The norm has shape (2, 1), so it broadcasts across the two columns. Replace zero norms with one; the zero row stays zero.", code: "safe = np.where(norm == 0, 1., norm)\nunit = x / safe  # [[0.6, 0.8], [0., 0.]]" }
      ],
      mathematics: "For a vector v, ||v||₂ = sqrt(Σᵢ vᵢ²). Dividing by ||v||₂ changes its length to one but preserves its direction. A zero vector has no direction, so the algorithm must define its behavior rather than divide by zero.",
      mistakes: [
        { title: "Reducing the wrong axis", text: "axis=0 combines rows and returns one norm per column. For one norm per row, reduce across columns with axis=1." },
        { title: "Ignoring broadcasting shapes", text: "A vector of shape (n,) aligns with the last dimension, not automatically with rows. Use keepdims=True or reshape explicitly when the operation is row-wise." },
        { title: "Assuming a slice is independent", text: "Basic NumPy slices are commonly views. Mutating a slice can mutate its source; call .copy() when independent storage is required." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For x with shape (5, 3), what shapes do x.mean(axis=0) and x.mean(axis=1) have?", hint: "A reduction removes the axis it combines; keepdims=True retains it with length one." },
        { level: "2 · Apply", prompt: "Normalize each column of a 2D array, leaving constant-zero columns unchanged.", hint: "Compute column norms with axis=0 and keepdims=True, then use np.where to guard zero denominators." },
        { level: "3 · Extend", prompt: "Write a function that returns row norms for an array of any number of rows and reports the indices of zero rows.", hint: "Use a Boolean mask from the norms and np.flatnonzero; test both (0, 2) and (1, 2) shapes." }
      ]
    },
  },
  {
    id: "matplotlib", group: "Scientific Python", title: "Matplotlib: plotting", short: "Matplotlib",
    time: "10 min", source: "intro/matplotlib/index.html",
    intro: "A good plot reveals structure that is hard to spot in a table. Matplotlib gives you control over figures, axes, labels, and visual encodings.",
    takeaways: ["A Figure is the whole canvas; Axes is the plotting area that holds data and labels.", "Plot related series on shared axes when comparison is the goal.", "Label axes, include units, and choose a scale that does not mislead.", "Use scatter plots for relationships and line plots for ordered or continuous data."],
    example: `fig, ax = plt.subplots()
ax.plot(time, signal)
ax.set(xlabel="Time (s)", ylabel="Amplitude", title="Measured signal")`,
  },
  {
    id: "scipy", group: "Scientific Python", title: "SciPy: scientific computing", short: "SciPy",
    time: "12 min", source: "intro/scipy/index.html",
    intro: "SciPy collects reliable, specialized algorithms for common scientific tasks. It complements NumPy rather than replacing it: routines accept and return array-based data.",
    takeaways: ["Use `scipy.integrate` for numerical integration and `scipy.optimize` for fitting or minimizing.", "`scipy.interpolate` estimates values between known data points.", "Specialized submodules cover signal processing, statistics, linear algebra, and more.", "Check for an established SciPy routine before writing and maintaining your own algorithm."],
    example: `res = minimize_scalar(lambda x: (x - 2)**2, bounds=(-5, 5), method="bounded")
x_min, f_min = float(res.x), float(res.fun)`,
  },
  {
    id: "help", group: "Scientific Python", title: "Finding help and documentation", short: "Find help",
    time: "6 min", source: "intro/help/help.html",
    intro: "Being effective with a scientific library is not about memorizing every function. It is about asking good questions and finding authoritative answers quickly.",
    takeaways: ["Read the official API reference for parameters, return values, and edge cases.", "Small experiments in an interactive session can clarify unfamiliar behavior.", "Search with the exact error message and relevant library/version details.", "Minimal reproducible examples make questions easier to answer."],
  },
  {
    id: "advanced-python", group: "Go deeper", title: "Advanced Python constructs", short: "Advanced Python",
    time: "10 min", source: "advanced/advanced_python/index.html",
    intro: "Python's abstractions can keep scientific code expressive without hiding its behavior. Iterators, generators, and context managers are especially useful for working with data and resources.",
    takeaways: ["Iterators produce values one at a time; generators make them easy to define.", "Context managers reliably set up and clean up resources with `with`.", "Decorators wrap functions to add reusable behavior.", "Choose abstractions that make the data flow clearer, not merely shorter."],
  },
  {
    id: "advanced-numpy", group: "Go deeper", title: "Advanced NumPy", short: "Advanced NumPy",
    time: "10 min", source: "advanced/advanced_numpy/index.html",
    intro: "Once arrays feel familiar, memory layout and vectorization explain why some approaches scale and others crawl. Advanced NumPy helps you reason about both performance and correctness.",
    takeaways: ["Vectorized operations move loops into optimized compiled code.", "Strides describe how array elements are laid out and traversed in memory.", "Views can share memory with their source; a mutation may affect both.", "Prefer clear array expressions, and measure before optimizing."],
  },
  {
    id: "debugging", group: "Go deeper", title: "Debugging code", short: "Debugging",
    time: "8 min", source: "advanced/debugging/index.html",
    intro: "Debugging is a process of reducing uncertainty. Reproduce the issue, inspect the state where assumptions break, then make the smallest fix that explains the evidence.",
    takeaways: ["Make the failure reproducible before changing code.", "Read tracebacks from the bottom up to find the exception and its origin.", "Inspect values and types at the boundary where behavior goes wrong.", "A focused test prevents the same bug from quietly returning."],
  },
  {
    id: "optimizing", group: "Go deeper", title: "Optimizing code", short: "Optimization",
    time: "8 min", source: "advanced/optimizing/index.html",
    intro: "Fast code starts with evidence, not guesswork. Profiling identifies the true bottleneck; then you can choose an optimization that preserves the result.",
    takeaways: ["Measure a representative workload before optimizing.", "Profile to locate expensive functions instead of guessing.", "Vectorization can reduce Python-level loop overhead.", "Re-run correctness tests and benchmarks after a change."],
  },
  {
    id: "sparse", group: "Go deeper", title: "SciPy sparse arrays", short: "Sparse arrays",
    time: "8 min", source: "advanced/scipy_sparse/introduction.html",
    intro: "Many scientific matrices contain mostly zeros. Sparse formats avoid storing those zeros, saving memory and often accelerating operations suited to sparse structure.",
    takeaways: ["Choose a sparse format based on how you build and use the matrix.", "CSR is useful for row slicing and matrix-vector products.", "Sparse and dense arrays have different operation support and trade-offs.", "Convert to dense only when the size makes that safe."],
  },
  {
    id: "images", group: "Go deeper", title: "Image manipulation and processing", short: "Image processing",
    time: "10 min", source: "advanced/image_processing/index.html",
    intro: "An image is an array with spatial dimensions and, often, a channel dimension. NumPy and SciPy let you treat image operations as transformations of that data.",
    takeaways: ["A grayscale image is commonly a 2D array; color images add a channel axis.", "Pixel values depend on the image's dtype and intensity range.", "Filtering and morphology operate on neighborhoods of pixels.", "Check axis order and color conventions when loading or displaying images."],
  },
  {
    id: "optimization", group: "Go deeper", title: "Mathematical optimization", short: "Mathematical optimization",
    time: "10 min", source: "advanced/mathematical_optimization/index.html",
    intro: "Optimization formalizes questions like “which parameter values make this model fit best?” SciPy gives you solvers, but you still need to define the objective and interpret the result.",
    takeaways: ["An objective function scores a candidate solution.", "Constraints restrict which candidates are allowed.", "Initial guesses and scaling can affect a solver's behavior.", "A successful solver status does not replace checking the result."],
    teaching: {
      why: "An optimizer searches for inputs that make an objective small or large. It can only solve the problem you encode, so units, penalties, constraints, and starting values are part of the mathematical model.",
      worked: [
        { title: "Define a bounded objective", text: "A quadratic has its minimum where its derivative is zero. A bounded numerical method can find the minimum using function evaluations even when you cannot derive it.", code: "result = minimize_scalar(lambda x: (x - target)**2 + offset,\n                         bounds=(lower, upper), method='bounded')\nminimum_x = float(result.x)" },
        { title: "Validate the solver result", text: "Inspect success and the objective value; also check boundaries and compare with a known case when possible.", code: "if not result.success:\n    raise RuntimeError(result.message)\nminimum_value = float(result.fun)" }
      ],
      mathematics: "A local minimum x* has f(x*) ≤ f(x) for nearby x. For a differentiable unconstrained interior minimum, f′(x*)=0, but that condition is not sufficient by itself. Constraints can make a boundary point optimal, and non-convex objectives can have multiple local minima.",
      mistakes: [
        { title: "Assuming every solver finds a global minimum", text: "Many algorithms are local and depend on initial values. Use bounds, multiple starts, or a global method when the objective warrants it." },
        { title: "Ignoring parameter scale", text: "Variables with very different magnitudes can make search steps ineffective. Rescale parameters and objective terms when appropriate." },
        { title: "Treating success as scientific validation", text: "A successful status means the algorithm met a numerical condition, not that the objective, data, or model is scientifically appropriate." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For a convex quadratic, how does the minimum change when a constant is added to the objective?", hint: "A constant shifts every objective value equally but does not move the minimizer." },
        { level: "2 · Apply", prompt: "Minimize a noisy squared-error objective over a physically plausible parameter interval.", hint: "Write the objective as a function, provide bounds, and inspect the returned success flag." },
        { level: "3 · Extend", prompt: "Fit two model parameters with different units and compare the optimizer's behavior before and after scaling.", hint: "Normalize parameter ranges and check that predictions remain unchanged after converting back." }
      ]
    },
  },
  {
    id: "c-interface", group: "Go deeper", title: "Interfacing with C", short: "Interfacing with C",
    time: "8 min", source: "advanced/interfacing_with_c/interfacing_with_c.html",
    intro: "When Python-level code is not enough, compiled code can provide speed or access to existing libraries. Crossing the Python/C boundary means paying attention to data representation and ownership.",
    takeaways: ["A native interface must agree on types, dimensions, and memory layout.", "Passing large arrays efficiently may require sharing a compatible buffer.", "Memory ownership and object lifetimes must be handled correctly.", "Prefer maintained binding tools over hand-written interfaces where practical."],
  },
  {
    id: "statistics", group: "Statistics & probability", title: "Explore and describe data", short: "Describe data",
    time: "18 min", sourceUrl: "https://docs.scipy.org/doc/scipy/reference/stats.html", sourceLabel: "Open the SciPy statistics reference",
    intro: "Start every analysis by asking what each row represents, what was measured, and how the data were collected. Descriptive statistics and plots reveal the shape, center, spread, and unusual features of a sample before you make claims about a population.",
    takeaways: ["Distinguish categorical, ordinal, discrete, and continuous variables before choosing a summary.", "Use the mean and standard deviation for roughly symmetric data; use the median and quantiles when skew or outliers matter.", "A histogram, empirical distribution, and box plot answer different questions; inspect more than one view.", "A sample summary describes observed data, not automatically the population or a causal effect."],
    teaching: {
      why: "A statistic compresses data, so it inevitably hides information. The mean is sensitive to extreme values, while the median is resistant; neither is universally best. A plot preserves more of the distribution's shape and can reveal mixtures, skew, gaps, or data-entry problems that a single number conceals.",
      worked: [
        { title: "Check the observations before summarizing", text: "Convert inputs to a finite one-dimensional array, then report both sample size and summaries. Missing or infinite values need an explicit policy rather than silently contaminating every result.", code: "x = np.asarray(readings, dtype=float)\nx = x[np.isfinite(x)]\nsummary = {'n': x.size, 'mean': x.mean(), 'median': np.median(x),\n           'sd': x.std(ddof=1), 'q1': np.quantile(x, .25),\n           'q3': np.quantile(x, .75)}" },
        { title: "Choose summaries that show skew", text: "One large reading can pull the mean far from most observations. Compare mean and median, then report the interquartile range alongside a spread measure.", code: "x = np.array([1., 2., 2., 3., 12.])\nprint(x.mean(), np.median(x))  # 4.0, 2.0\nprint(np.quantile(x, .75) - np.quantile(x, .25))" },
        { title: "Plot the distribution and individual values", text: "A histogram emphasizes shape but depends on bin width. A box plot summarizes quartiles and potential outliers; a strip or dot plot keeps small-sample observations visible.", code: "fig, axes = plt.subplots(1, 2, figsize=(8, 3))\naxes[0].hist(x, bins='auto', edgecolor='white')\naxes[1].boxplot(x, vert=False)\naxes[0].set(xlabel='Reading', ylabel='Count')\naxes[1].set(xlabel='Reading')" }
      ],
      mathematics: "For observations x₁,…,xₙ, the sample mean is x̄ = (1/n)Σxᵢ. The sample variance s² = (1/(n−1))Σ(xᵢ−x̄)² estimates population variance when observations are an independent random sample; the n−1 correction accounts for estimating the mean. The median is the 50th percentile, and IQR = Q₃−Q₁ describes the middle half of the sample.",
      mistakes: [
        { title: "Treating the mean as a typical value for skewed data", text: "A mean can be far from most observations when a tail is long. Show the median and a distribution plot, and explain which summary answers the question." },
        { title: "Calling every unusual point an error", text: "An outlier may be a valid rare event, a measurement problem, or evidence of a second population. Verify its provenance before excluding it." },
        { title: "Reporting standard deviation without its context", text: "Standard deviation describes spread around a mean; it is not the uncertainty of the mean. Standard error addresses estimate variability and depends on sample size." },
        { title: "Choosing histogram bins to tell a preferred story", text: "Bin width changes the visible shape. Check a reasonable range of bins or use an empirical cumulative distribution as a bin-free complement." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For [2, 2, 3, 4, 20], compare the mean, median, and range. Which summaries are most affected by 20?", hint: "Compute them directly and explain the role of the extreme observation." },
        { level: "2 · Apply", prompt: "Write a NumPy summary for a sensor vector with missing values that returns n, median, IQR, and sample standard deviation; plot a histogram with labeled units.", hint: "Filter non-finite observations once, then use quantile and std(ddof=1)." },
        { level: "3 · Extend", prompt: "Compare two groups with different sample sizes and a strongly skewed response. Show raw points and distribution summaries, and justify the summaries you report.", hint: "Do not rely on bar charts of means alone; include the observations or a distribution-aware view." }
      ]
    },
  },
  {
    id: "stats-probability", group: "Statistics & probability", title: "Build probability models", short: "Probability models",
    time: "18 min", sourceUrl: "https://www.probabilitycourse.com/", sourceLabel: "Open Introduction to Probability, Statistics, and Random Processes",
    intro: "Probability describes uncertainty in a defined model. Events, conditional probabilities, random variables, and distributions provide a language for prediction and inference; the assumptions of the model must still match the way data were generated.",
    takeaways: ["Probability is assigned to events in a sample space; disjoint events add, while independent events multiply.", "Conditional probability updates an event's probability after learning information: P(A|B)=P(A∩B)/P(B).", "A random variable maps outcomes to numbers; its PMF, PDF, or CDF describes its distribution.", "Expectation and variance summarize a model; they are not guarantees about any one observation.", "Bayes' rule combines prior probability and the likelihood of evidence to produce a posterior probability."],
    teaching: {
      why: "A statistical method works by comparing observed data with what a probability model says could happen. Defining the random experiment and the event precisely prevents common errors such as confusing P(A|B) with P(B|A), or treating independent outcomes as if they were mutually exclusive.",
      worked: [
        { title: "Write the event before calculating", text: "For two fair dice, let A be 'sum is 8' and B be 'first die is even'. There are 36 equally likely ordered outcomes. Count the joint event first, then divide by the number of outcomes in B.", code: "P_A = 5 / 36\nP_B = 18 / 36\nP_A_and_B = 3 / 36\nP_A_given_B = P_A_and_B / P_B  # 1/6" },
        { title: "Update a probability with Bayes' rule", text: "Suppose a condition affects 1% of a population, a test detects it 95% of the time, and has 5% false positives. A positive result is not a 95% chance of the condition: the base rate matters.", code: "prior = 0.01\nsensitivity = 0.95\nfalse_positive = 0.05\nposterior = sensitivity * prior / (\n    sensitivity * prior + false_positive * (1 - prior))\nprint(posterior)  # about 0.161" },
        { title: "Translate a distribution into scientific quantities", text: "For a binomial count of successes, n is the number of independent trials and p is the success probability. Its expected count is np and its variance is np(1−p).", code: "from scipy.stats import binom\nk = np.arange(0, 11)\npmf = binom.pmf(k, n=10, p=0.3)\nprobability_at_most_four = binom.cdf(4, n=10, p=0.3)" }
      ],
      mathematics: "For events A and B with P(B)>0, P(A|B)=P(A∩B)/P(B). Independence means P(A∩B)=P(A)P(B), equivalently P(A|B)=P(A). Bayes' rule is P(A|B)=P(B|A)P(A)/P(B). For a discrete random variable X, E[X]=ΣₓxP(X=x) and Var(X)=E[(X−E[X])²]; for a continuous variable, replace sums with integrals over its density.",
      mistakes: [
        { title: "Confusing independence with disjointness", text: "Disjoint events cannot occur together; independent events do not change one another's probabilities. Nonzero-probability disjoint events are not independent." },
        { title: "Reversing conditional probabilities", text: "P(test positive | condition) is sensitivity, not P(condition | test positive). Use Bayes' rule and include the prevalence and false-positive rate." },
        { title: "Treating a PDF value as a probability", text: "A density can exceed one and has units. Probabilities are areas under the density over intervals; for discrete variables, use PMFs." },
        { title: "Using a familiar distribution by name only", text: "Check the generative assumptions: fixed independent trials for a binomial, event counts in a fixed interval for Poisson, and an appropriate continuous model for a normal distribution." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "A disease affects 2% of a population. A test has 90% sensitivity and a 4% false-positive rate. Calculate the probability of disease after a positive result.", hint: "Use P(D|+) = P(+|D)P(D) / [P(+|D)P(D)+P(+|not D)P(not D)]." },
        { level: "2 · Apply", prompt: "Use scipy.stats to calculate a binomial probability and cumulative probability for a quality-control process; explain what n and p mean in the experiment.", hint: "Use binom.pmf and binom.cdf; check that a probability is between 0 and 1." },
        { level: "3 · Extend", prompt: "Choose whether a count of events should be modeled with a binomial or Poisson distribution. State the sampling assumptions, calculate a probability, and assess whether the approximation is plausible.", hint: "Compare fixed trial counts with events over exposure and check whether n is large and p is small for a Poisson approximation." }
      ]
    },
  },
  {
    id: "stats-simulation", group: "Statistics & probability", title: "Simulate random variables and experiments", short: "Statistical simulation",
    time: "22 min", sourceUrl: "https://www.probabilitycourse.com/chapter14/Chapter_14.pdf", sourceLabel: "Read the ProbabilityCourse simulation chapter",
    intro: "Simulation uses a computer to generate outcomes from an explicit probability model. The linked chapter derives common sampling algorithms from Uniform(0,1); in everyday work, NumPy and SciPy provide tested generators, while understanding the constructions helps you verify and adapt them.",
    takeaways: ["Create a local pseudorandom generator with np.random.default_rng(seed) so results can be reproduced.", "A Bernoulli trial is an indicator U<p; summing independent indicators produces binomial counts, and repeated trials until success produce geometric counts.", "Inverse-transform sampling sets X=F⁻¹(U); for discrete variables, choose the first cumulative probability that reaches U.", "Gamma variables with integer shape can be built from exponential waiting times; Poisson counts arise from the number of such arrivals in a fixed interval.", "Rejection sampling accepts a proposal Y with probability f(Y)/(c g(Y)); a tighter valid envelope is more efficient.", "Prefer NumPy Generator and scipy.stats for standard distributions; use custom algorithms when learning or modeling a nonstandard law."],
    teaching: {
      why: "A simulation is not an experiment on reality; it is repeated sampling from a mathematical model. Its Monte Carlo error shrinks at about 1/√n, so quadrupling the number of draws roughly halves typical simulation noise. A fixed seed makes a pseudorandom sequence repeatable, but it does not validate the assumptions or eliminate sampling error.",
      worked: [
        { title: "Estimate a coin's probability and show convergence", text: "Generate all outcomes with one local generator. The running proportion fluctuates early, then typically settles near p; this is the law of large numbers, not a promise of monotone convergence.", code: "rng = np.random.default_rng(42)\np = 0.6\nheads = rng.random(1000) < p\nrunning_rate = np.cumsum(heads) / np.arange(1, heads.size + 1)" },
        { title: "Sample a discrete law by cumulative probabilities", text: "Partition [0,1) into intervals with lengths equal to the outcome probabilities. searchsorted with side='right' implements the first cumulative boundary strictly greater than U and handles boundary ties consistently.", code: "outcomes = np.array([1, 2, 3, 4])\nprobabilities = np.array([.35, .15, .40, .10])\ncumulative = np.cumsum(probabilities)\nu = rng.random(5000)\nsamples = outcomes[np.searchsorted(cumulative, u, side='right')]" },
        { title: "Generate geometric and negative-binomial counts", text: "A geometric variable counts trials through the first success. A negative-binomial variable can be formed by summing independent geometric waiting times; NumPy's negative_binomial instead counts failures before the requested number of successes, so check the convention.", code: "waiting_times = rng.geometric(p=.2, size=1000)\nfailures_before_5 = rng.negative_binomial(n=5, p=.2, size=1000)\ntrials_through_5 = failures_before_5 + 5" },
        { title: "Derive a continuous inverse transform", text: "For an exponential distribution with rate λ, F(x)=1−exp(−λx), so solving U=F(x) gives X=−log(1−U)/λ. Since 1−U is also uniform, −log(U)/λ is equivalent.", code: "rate = 2.0\nu = rng.random(5000)\nexponential_samples = -np.log1p(-u) / rate" },
        { title: "Build a Gamma variable from waiting times", text: "The sum of k independent exponential waiting times with rate λ has a Gamma distribution with shape k and rate λ. This is useful when the shape is an integer and makes the construction transparent.", code: "shape, rate = 4, 2.0\ngamma_samples = rng.exponential(scale=1/rate, size=(5000, shape)).sum(axis=1)" },
        { title: "Count arrivals in a Poisson process", text: "If independent interarrival times are exponential with rate λ, the number arriving by time t is Poisson with mean λt. Simulate waiting times to see the process construction, or use the tested Poisson generator for routine work.", code: "def count_arrivals(rate, end_time, rng):\n    elapsed, count = 0.0, 0\n    while True:\n        elapsed += rng.exponential(scale=1/rate)\n        if elapsed > end_time:\n            return count\n        count += 1\n\narrival_count = count_arrivals(rate=3.0, end_time=2.0, rng=rng)" },
        { title: "Generate normal pairs with Box–Muller", text: "Transform two independent uniform values into two independent standard normals. Guard the logarithm against the rare exact zero returned by a finite pseudorandom generator; in practice, use a library generator.", code: "u1 = np.maximum(rng.random(5000), np.finfo(float).tiny)\nu2 = rng.random(5000)\nradius = np.sqrt(-2*np.log(u1))\nz1 = radius * np.cos(2*np.pi*u2)\nz2 = radius * np.sin(2*np.pi*u2)" },
        { title: "Use rejection sampling when inversion is difficult", text: "Choose an easy proposal density g and a constant c satisfying f(x)≤c g(x) everywhere. Draw Y from g and U uniformly; accept Y when U≤f(Y)/(c g(Y)). For Beta(2,4) under a uniform proposal, c=135/64; on average c proposals are needed per accepted value.", code: "proposal = rng.random(10000)\n# Beta(2,4) density: 20*x*(1-x)**3; its maximum is 135/64.\naccept = rng.random(proposal.size) < (256/27) * proposal * (1-proposal)**3\nbeta_samples = proposal[accept]" },
        { title: "Use a shifted proposal for a conditional Gamma law", text: "To sample Gamma(2,1) conditional on X>5, draw Y=5+Exponential(scale=2) and accept with probability (Y/5)exp(−(Y−5)/2). Conditioning changes the target density; merely discarding values below five is correct but can be inefficient.", code: "y = 5 + rng.exponential(scale=2)\naccept = rng.random() < (y/5) * np.exp(-(y-5)/2)\n# Repeat proposals until the desired number are accepted." },
        { title: "Use tested distribution APIs for real analysis", text: "NumPy's Generator samples efficiently; scipy.stats also provides PMFs, PDFs, CDFs, quantiles, and statistical tests. A Cauchy draw can be generated by tan(π(U−1/2)); this distribution has no finite mean, so its simulated sample mean does not settle as sample size grows. Parameter conventions differ: SciPy's exponential scale is 1/rate.", code: "normal = rng.normal(loc=10, scale=2, size=5000)\nu = rng.random(5000)\ncauchy = np.tan(np.pi * (u - .5))\nfrom scipy.stats import expon, geom, poisson\nprob_below = expon.cdf(3, scale=1/2)\ncount_probability = poisson.pmf(4, mu=3)\ntrials_to_success = geom.rvs(.2, random_state=rng)" }
      ],
      mathematics: "If U~Uniform(0,1) and F is a continuous CDF, then F⁻¹(U) has CDF F because P(F⁻¹(U)≤x)=P(U≤F(x))=F(x). For rejection sampling, the accepted proposal density is proportional to g(y)·f(y)/(c g(y))=f(y)/c, which normalizes to f; acceptance probability is 1/c. If a simulated estimate is the mean of n independent draws with variance σ², its Monte Carlo standard error is σ/√n.",
      mistakes: [
        { title: "Using the global random state", text: "Global draws make results depend on unrelated code. Pass or create a Generator and record its seed when repeatability matters." },
        { title: "Using a random seed as evidence of correctness", text: "A seed only fixes the pseudorandom sequence. Check sample moments, quantiles, frequencies, and known probabilities against theory over repeated runs." },
        { title: "Forgetting discrete CDF boundary logic", text: "A discrete inverse CDF returns the smallest outcome whose cumulative probability is at least U. Check that probabilities are finite, nonnegative, and sum to one." },
        { title: "Using an invalid rejection envelope", text: "If c is too small, f/(cg) can exceed one and the accepted distribution is wrong. Prove or verify the envelope over the full support." },
        { title: "Confusing exponential rate and scale", text: "If the rate is λ, the mean is 1/λ. NumPy's exponential uses scale=1/λ, and scipy.stats.expon uses scale=1/λ." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Simulate 2,000 biased coin tosses with p=0.3. Plot the running proportion and explain why it moves less sharply as n grows.", hint: "Use default_rng, a Boolean comparison, cumsum, and an x-axis beginning at one." },
        { level: "2 · Apply", prompt: "Implement a discrete inverse-CDF sampler for outcomes [0, 1, 2] with probabilities [0.2, 0.5, 0.3]. Validate the inputs and compare simulated frequencies with the target.", hint: "Use cumulative sums and searchsorted; frequencies should be close, not exactly equal." },
        { level: "3 · Extend", prompt: "Implement both a Box–Muller standard-normal generator and rejection sampling from a one-sided exponential proposal; add an independent random sign for the full normal. Compare moments and histograms with NumPy's generator.", hint: "For the half-normal target, accept proposal y with probability exp(−(y−1)^2/2); compare the accepted distribution, not just its mean." },
        { level: "4 · Investigate", prompt: "Use inverse-CDF sampling to generate Cauchy samples, repeat the sample-mean experiment at several sample sizes, and explain why the mean does not stabilize. Then implement the conditional Gamma(2,1), X>5, rejection sampler and estimate its acceptance rate.", hint: "The Cauchy distribution has no finite mean. For the conditional Gamma sampler, use Y=5+Exponential(scale=2) and accept with probability (Y/5)exp(−(Y−5)/2)." }
      ]
    },
  },
  {
    id: "stats-sampling", group: "Statistics & probability", title: "Understand sampling distributions", short: "Sampling distributions",
    time: "18 min", sourceUrl: "https://docs.scipy.org/doc/scipy/reference/stats.html", sourceLabel: "Open the SciPy statistics reference",
    intro: "A statistic changes from sample to sample. Its sampling distribution explains standard errors, confidence intervals, and why the central limit theorem makes many averages approximately normal even when the original data are not.",
    takeaways: ["The law of large numbers concerns convergence of sample averages; the central limit theorem concerns their standardized sampling distribution.", "The standard error measures variability of an estimator across repeated samples, not the spread of individual observations.", "For independent observations with variance σ², the mean has standard error σ/√n.", "Bootstrap resampling approximates an estimator's sampling distribution by sampling observed cases with replacement.", "Resampling cannot repair biased sampling, dependence, or a dataset that poorly represents the target population."],
    teaching: {
      why: "Inference asks how an estimate would vary if the data collection were repeated. That counterfactual distribution is usually not directly observable, but probability theory or resampling can approximate it. Increasing n reduces standard error at a square-root rate, provided the observations contain independent information.",
      worked: [
        { title: "Simulate the sampling distribution of a mean", text: "Draw many independent samples from a skewed population, calculate one mean per sample, and plot those means. The distribution of means is usually more symmetric than the population when samples are large enough.", code: "rng = np.random.default_rng(4)\npopulation = rng.exponential(scale=1, size=(5000, 40))\nsample_means = population.mean(axis=1)\nprint(sample_means.mean(), sample_means.std(ddof=1))" },
        { title: "Compare empirical and theoretical standard errors", text: "For an exponential population with scale 1, the population standard deviation is 1. Thus the mean of 40 independent observations has standard error 1/√40. A simulation estimates this spread across samples.", code: "theoretical_se = 1 / np.sqrt(40)\nempirical_se = sample_means.std(ddof=1)\nprint(theoretical_se, empirical_se)" },
        { title: "Bootstrap an interval for a statistic", text: "Resample the observed measurements with replacement, preserving the original sample size. The percentile interval uses quantiles of bootstrap estimates; it approximates repeated-sample uncertainty but depends on the sample representing the population.", code: "boot = np.array([rng.choice(readings, size=len(readings), replace=True).mean()\n                  for _ in range(5000)])\ninterval = np.quantile(boot, [.025, .975])" }
      ],
      mathematics: "If X₁,…,Xₙ are independent with finite mean μ and variance σ², then E[X̄]=μ and Var(X̄)=σ²/n, so SE(X̄)=σ/√n. The central limit theorem states that √n(X̄−μ)/σ approaches a standard normal distribution under suitable conditions. Bootstrap draws approximate the empirical distribution Fₙ and recompute the statistic; the bootstrap standard error is the sample standard deviation of those recomputed estimates.",
      mistakes: [
        { title: "Saying the central limit theorem makes the data normal", text: "It concerns the distribution of a suitably standardized sample mean, not the individual observations. Dependence, heavy tails, or small samples can make the approximation poor." },
        { title: "Using n instead of √n", text: "The standard error decreases proportionally to 1/√n. To halve it, you generally need about four times as many independent observations." },
        { title: "Bootstrapping rows that are not independent", text: "Time series, clustered measurements, and paired designs require resampling units that preserve their dependence structure." },
        { title: "Treating a bootstrap interval as automatic truth", text: "Small samples, strong skew, boundary parameters, or biased samples can make naive percentile intervals unreliable. State the method and limitations." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "If sample size rises from 25 to 100 and population spread is unchanged, what happens to the standard error of the mean?", hint: "Compare σ/√25 with σ/√100." },
        { level: "2 · Apply", prompt: "Simulate sampling distributions of the mean from a skewed population for n=5 and n=50. Plot them and compare their means, spreads, and shapes.", hint: "Keep the population fixed and use many rows as independent samples; label each histogram." },
        { level: "3 · Extend", prompt: "Build a seeded bootstrap percentile interval for the median, then compare its width with a bootstrap interval for the mean on data with one extreme value.", hint: "Resample observations, recompute each statistic, and use matching quantiles; discuss robustness." }
      ]
    },
  },
  {
    id: "stats-hypothesis", group: "Statistics & probability", title: "Test a statistical hypothesis", short: "Hypothesis tests",
    time: "18 min", sourceUrl: "https://docs.scipy.org/doc/scipy/reference/stats.html", sourceLabel: "Open the SciPy statistics reference",
    intro: "A hypothesis test asks whether data are surprising under a specified null model. It is a decision procedure with controlled long-run error rates, not a machine that declares a scientific claim true or false.",
    takeaways: ["State a null hypothesis, an alternative, the test statistic, and the sampling assumptions before looking at results.", "A p-value is the probability, under the null model, of a statistic at least as extreme as observed.", "A small p-value is not the probability that the null is true, nor a measure of effect importance.", "Type I error is a false positive; Type II error is a missed effect; power is 1−β.", "Report the estimated effect and confidence interval, and account for multiple testing when many hypotheses are examined."],
    teaching: {
      why: "The null model gives a reference distribution for a test statistic. The p-value measures how far the observed result lies into its tail, assuming that model and the study design are valid. A threshold such as α=0.05 is a chosen long-run false-positive rate, not a natural boundary between important and unimportant effects.",
      worked: [
        { title: "Define the scientific contrast", text: "Suppose a process should produce mean fill volume 500 mL. A two-sided test asks whether the population mean differs from 500, while a one-sided test must be justified before seeing the data.", code: "H0: mu = 500\nH1: mu != 500\n# The sample statistic is the observed mean; quantify its distance in standard-error units." },
        { title: "Calculate a one-sample t test", text: "When population variance is unknown, the one-sample t statistic compares the sample mean with the null value using the estimated standard error. SciPy returns the statistic and p-value; inspect the alternative and assumptions.", code: "from scipy.stats import ttest_1samp\nresult = ttest_1samp(volumes, popmean=500, alternative='two-sided')\nprint(result.statistic, result.pvalue)" },
        { title: "Interpret the result with the effect", text: "A p-value alone omits units and practical size. Report the estimated difference, a confidence interval, sample size, test direction, p-value, and whether the model assumptions are credible.", code: "difference = np.mean(volumes) - 500\nci = mean_confidence_interval(volumes)\nprint({'n': len(volumes), 'difference_ml': difference,\n       'mean_ci_ml': ci, 'p_value': result.pvalue})" }
      ],
      mathematics: "For H₀: μ=μ₀, the one-sample statistic is t=(x̄−μ₀)/(s/√n), with n−1 degrees of freedom under independent normal observations (or an adequate approximation). The two-sided p-value is P(|T|≥|t_observed| | H₀). A level-α test has P(reject H₀|H₀ true)≤α under its assumptions. Power is P(reject H₀|a specified alternative is true).",
      mistakes: [
        { title: "Treating p as the probability the null is true", text: "The p-value is computed conditional on the null model. It does not give P(H₀|data); that would require a Bayesian model and prior." },
        { title: "Choosing a one-sided test after seeing the direction", text: "The alternative and direction must be set by the scientific question before observing results. Switching after inspection inflates false-positive risk." },
        { title: "Equating statistical significance with importance", text: "A tiny effect can be significant with a huge sample, and an important effect can be uncertain in a small sample. Report effect size and interval." },
        { title: "Running many tests without adjustment", text: "With many independent tests, false positives accumulate. Define primary outcomes, use an appropriate family-wise or false-discovery procedure, and report exploratory analyses transparently." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "A test gives p=0.03. State exactly what this probability means under H0 and give two things it does not mean.", hint: "Condition on the null model and the chosen test procedure." },
        { level: "2 · Apply", prompt: "Analyze a sample of production measurements against a target using a two-sided one-sample t test. Return n, mean difference, 95% interval, t statistic, p-value, and a cautious conclusion.", hint: "Use scipy.stats.ttest_1samp and distinguish statistical evidence from practical tolerance." },
        { level: "3 · Extend", prompt: "Simulate repeated experiments under a true null and under a meaningful nonzero effect. Estimate false-positive rate and power at α=0.05; examine how sample size changes power.", hint: "Generate each experiment from its stated model and count rejections over many repetitions." }
      ]
    },
  },
  {
    id: "stats-comparisons", group: "Statistics & probability", title: "Compare groups and treatments", short: "Compare groups",
    time: "20 min", sourceUrl: "https://docs.scipy.org/doc/scipy/reference/stats.html", sourceLabel: "Open the SciPy statistics reference",
    intro: "Comparisons should match the study design. Independent groups, repeated measurements on the same subjects, and three or more treatments call for different models; estimate the contrast directly and communicate its uncertainty.",
    takeaways: ["Use Welch's t method for two independent means unless equal variances are justified.", "Use a paired analysis for matched or repeated observations; analyze within-pair differences.", "ANOVA tests whether at least one of several means differs, but does not identify which groups differ.", "Permutation or rank-based methods can help when parametric assumptions are doubtful, but they still need appropriate exchangeability and design assumptions.", "Report effect sizes and intervals, not only a test statistic."],
    teaching: {
      why: "The experimental unit and assignment process determine which observations are independent. Treating repeated measurements as independent overstates information; treating unrelated observations as paired invents a relationship. A contrast such as mean(treatment)−mean(control) is usually more interpretable than comparing separate p-values.",
      worked: [
        { title: "Two independent groups with unequal variance", text: "Welch's test uses each sample's own variance and does not pool them. Its confidence interval estimates the difference in population means directly.", code: "from scipy.stats import ttest_ind\nresult = ttest_ind(treatment, control, equal_var=False)\ndifference = np.mean(treatment) - np.mean(control)" },
        { title: "Matched before-and-after measurements", text: "For the same subjects measured twice, compute one difference per subject and test the mean difference. Pairing removes between-subject variability when the matching is real.", code: "from scipy.stats import ttest_rel\ndelta = after - before\nresult = ttest_rel(after, before)\nmean_change = delta.mean()" },
        { title: "Three or more independent treatment groups", text: "A one-way ANOVA compares between-group variation with within-group variation. A significant omnibus result says not all means are equal; planned contrasts or multiplicity-controlled post-hoc comparisons locate differences.", code: "from scipy.stats import f_oneway\nomnibus = f_oneway(control, dose_low, dose_high)\n# Follow with prespecified, multiplicity-aware comparisons." }
      ],
      mathematics: "For two independent means, the estimated contrast is Δ̂=x̄₁−x̄₂ and Welch's standard error is √(s₁²/n₁+s₂²/n₂), with degrees of freedom estimated by the Welch–Satterthwaite formula. For paired data, form dᵢ=xᵢ,after−xᵢ,before and use SE(d̄)=s_d/√n. One-way ANOVA decomposes total sum of squares into between- and within-group components and uses F=MS_between/MS_within under independent normal errors with common variance.",
      mistakes: [
        { title: "Using separate confidence-interval overlap as the test", text: "The relevant uncertainty is for the contrast itself. Compute the difference and its standard error or confidence interval directly." },
        { title: "Ignoring pairing", text: "Pair IDs carry information. Match rows correctly and analyze within-pair differences; do not apply an independent-groups test to repeated measures." },
        { title: "Doing many unadjusted pairwise tests after ANOVA", text: "The family-wise chance of a false positive rises with the number of comparisons. Use planned contrasts or a suitable post-hoc correction." },
        { title: "Assuming a nonparametric test has no assumptions", text: "Rank and permutation methods still rely on design-specific conditions such as independent observations or exchangeability. They may test a different estimand than a mean difference." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Choose an independent, paired, or one-way ANOVA approach for three scenarios: separate patients in two treatments, same patients before/after, and three independent machine settings.", hint: "Identify the experimental unit and whether observations share subjects." },
        { level: "2 · Apply", prompt: "Compare two treatment groups with Welch's t test and a confidence interval for the mean difference. Include an effect size in original measurement units.", hint: "Use the group variances separately; do not infer difference from two individual intervals." },
        { level: "3 · Extend", prompt: "Analyze three treatments with an omnibus ANOVA, inspect group distributions and residuals, then report multiplicity-controlled follow-up contrasts.", hint: "A significant F test does not identify the differing pair; plan and adjust follow-up comparisons." }
      ]
    },
  },
  {
    id: "stats-categorical", group: "Statistics & probability", title: "Analyze counts and proportions", short: "Categorical data",
    time: "18 min", sourceUrl: "https://docs.scipy.org/doc/scipy/reference/stats.html", sourceLabel: "Open the SciPy statistics reference",
    intro: "Categorical outcomes are counts, not continuous measurements. Binomial models describe a success proportion; contingency tables describe relationships between categories. Their uncertainty and effect sizes should be reported with the underlying counts.",
    takeaways: ["A sample proportion is x/n and its uncertainty depends on both the observed proportion and sample size.", "Use an exact or score-based interval for a proportion, especially near zero or one; the naive Wald interval can fail.", "A chi-square goodness-of-fit test compares observed and expected counts under a specified model.", "A chi-square independence test asks whether two categorical variables are associated.", "For sparse 2×2 tables, Fisher's exact test may be preferable; association does not establish causation."],
    teaching: {
      why: "Counts have discrete sampling distributions and cannot take negative values, so normal approximations can break near boundaries or with small samples. A contingency table preserves the number of observations in each combination and makes the expected-count model visible.",
      worked: [
        { title: "Estimate a binomial proportion", text: "A defect rate is the number of defective items divided by the number inspected. Use a proportion interval method that respects the [0,1] parameter space instead of blindly using estimate ± 1.96 standard errors.", code: "from scipy.stats import binomtest\nsuccesses, total = 12, 200\nresult = binomtest(successes, total)\ninterval = result.proportion_ci(confidence_level=0.95, method='wilson')" },
        { title: "Test a categorical distribution", text: "A goodness-of-fit test compares observed counts with counts expected under a specified set of probabilities. Expected counts must be supplied from the null model, not estimated by looking for a convenient result.", code: "from scipy.stats import chisquare\nobserved = np.array([52, 48, 61, 39])\nexpected = np.full(4, observed.sum() / 4)\nresult = chisquare(observed, f_exp=expected)" },
        { title: "Test association in a contingency table", text: "For a table of treatment by outcome, the independence model expects row_total×column_total/grand_total in each cell. Inspect the table and expected counts, and report an association measure alongside the p-value.", code: "from scipy.stats import chi2_contingency\ntable = np.array([[30, 10], [20, 40]])\nchi2, p_value, dof, expected = chi2_contingency(table, correction=False)" }
      ],
      mathematics: "For x successes among n independent Bernoulli trials, p̂=x/n and Var(p̂)=p(1−p)/n. Under independence, a contingency-table cell has expected count Eᵢⱼ=(row totalᵢ)(column totalⱼ)/N. Pearson's statistic is χ²=Σ(Oᵢⱼ−Eᵢⱼ)²/Eᵢⱼ and is approximately chi-square distributed when expected counts are adequate. A significant association does not identify direction or imply causality.",
      mistakes: [
        { title: "Using a normal interval for tiny counts", text: "The Wald interval can extend below zero or above one and has poor coverage near boundaries. Use a Wilson or exact interval and state which method you chose." },
        { title: "Comparing percentages without denominators", text: "A proportion based on 5 observations is much less precise than the same proportion based on 5,000. Always show numerator and denominator." },
        { title: "Treating expected counts as observed counts", text: "Expected values come from the null model. Check their adequacy before relying on the chi-square approximation; use exact methods for sparse tables." },
        { title: "Calling association a treatment effect", text: "Confounding, selection, and study design determine causal interpretation. A contingency-table test alone only measures evidence of association." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Two factories have defect proportions 4/50 and 40/500. Compare the estimates and explain why sample sizes still matter.", hint: "The proportions are equal, but their uncertainty differs." },
        { level: "2 · Apply", prompt: "Build a confidence interval for a failure proportion and test whether a three-category outcome matches stated target probabilities.", hint: "Use scipy.stats.binomtest for a Wilson interval and chisquare with expected counts derived from the null." },
        { level: "3 · Extend", prompt: "Analyze a treatment-by-response contingency table. Return observed and expected counts, chi-square statistic, degrees of freedom, p-value, and an interpretable effect-size measure.", hint: "For a table, Cramer's V = sqrt(chi2 / (N * min(rows-1, columns-1)))." }
      ]
    },
  },
  {
    id: "stats-design", group: "Statistics & probability", title: "Design a defensible study", short: "Study design",
    time: "16 min", sourceUrl: "https://www.probabilitycourse.com/", sourceLabel: "Open Introduction to Probability, Statistics, and Random Processes",
    intro: "A sound analysis cannot rescue a biased or poorly designed study. Define the target population and estimand, choose the sampling and assignment plan, identify the experimental unit, and decide outcomes and analysis before collecting data.",
    takeaways: ["Random sampling supports generalization; random assignment supports causal comparisons.", "Observational associations can be confounded and should not be described as causal without a defensible design.", "Plan sample size around a meaningful effect, variability, significance level, and desired power.", "Avoid pseudoreplication: the number of measured rows may exceed the number of independent experimental units.", "Predefine primary outcomes, exclusions, and stopping rules; document exploratory analyses separately."],
    teaching: {
      why: "Statistical validity begins before computation. Sampling determines which population the data represent; assignment determines whether treatment groups are comparable. A large biased sample can estimate the wrong quantity very precisely, and repeated measurements on one unit do not create independent experimental units.",
      worked: [
        { title: "Separate target, sample, and experimental unit", text: "For a sensor calibration study, the target could be all sensors of a model, the sampled units are selected sensors, and repeated readings are nested within each sensor. Treating every reading as independent would overstate the effective sample size.", code: "target_population = 'all sensors of this model'\nexperimental_unit = 'sensor'\nmeasurement_unit = 'individual reading'\n# Keep sensor identifiers so repeated readings remain clustered." },
        { title: "Use random assignment to reduce confounding", text: "Randomly assign independent units to conditions, using a local generator and recording the assignment. Block on a strong known factor when appropriate, then preserve the design in the analysis.", code: "rng = np.random.default_rng(7)\norder = rng.permutation(40)\nlabels = np.empty(40, dtype=int)\nlabels[order[:20]] = 0\nlabels[order[20:]] = 1" },
        { title: "Plan precision and power before data collection", text: "For a two-group comparison, specify the smallest scientifically meaningful difference and a plausible standard deviation. A rough normal approximation shows how required sample size grows with variability and shrinks with larger effects.", code: "from scipy.stats import norm\nalpha, power = 0.05, 0.80\nz_alpha = norm.ppf(1 - alpha/2)\nz_power = norm.ppf(power)\ndelta, sigma = 2.0, 5.0\nn_per_group = int(np.ceil(2 * sigma**2 * (z_alpha + z_power)**2 / delta**2))" }
      ],
      mathematics: "For two equally sized independent groups with common standard deviation σ and target difference Δ, a normal-approximation planning formula is n per group ≈ 2σ²(z₁₋α/₂+z_power)²/Δ². It is only a planning approximation: exact power depends on the test, degrees of freedom, allocation ratio, missingness, clustering, and analysis plan. Random assignment balances confounders in expectation, not necessarily in a small realized study.",
      mistakes: [
        { title: "Confusing random sampling and random assignment", text: "Sampling affects generalizability; assignment affects causal comparability. One does not automatically provide the benefit of the other." },
        { title: "Counting repeated measurements as independent subjects", text: "Repeated observations share a unit and are correlated. Model the hierarchy or summarize at the randomized unit; do not inflate n by counting every row." },
        { title: "Choosing sample size after seeing the result", text: "Optional stopping and repeated unplanned analyses change error rates. Define a stopping plan or use a sequential method designed for it." },
        { title: "Ignoring missingness and exclusions", text: "Predefine data-quality rules and report how many units were excluded and why. If missingness depends on outcomes, complete-case analysis can be biased." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Explain why random sampling and random assignment answer different questions, and identify which one supports a causal comparison.", hint: "Think about representation of a population versus comparability between treatment groups." },
        { level: "2 · Apply", prompt: "Write a reproducible random assignment function for two balanced groups, preserving every unit exactly once and validating an even sample size.", hint: "Use default_rng(seed).permutation and return assignments in original unit order." },
        { level: "3 · Extend", prompt: "Plan a two-arm study: choose a meaningful effect, estimate variability from prior evidence, calculate approximate n per group for 80% power, then discuss attrition, clustering, multiplicity, and limitations.", hint: "Use the displayed normal-approximation formula as a starting point, not as a substitute for design-specific power analysis." }
      ]
    },
  },
  {
    id: "sympy", group: "Packages & practice", title: "Symbolic mathematics with SymPy", short: "SymPy",
    time: "8 min", source: "packages/sympy.html",
    intro: "Numerical computing evaluates expressions at specific values; symbolic computing manipulates exact mathematical expressions. SymPy brings algebra, calculus, and equation solving into Python.",
    takeaways: ["Create symbols explicitly before building symbolic expressions.", "Symbolic differentiation and integration operate on expressions, not sampled arrays.", "Exact values such as rational numbers can avoid floating-point approximation.", "Use numerical evaluation when you need a decimal result."],
  },
  {
    id: "scikit-image", group: "Packages & practice", title: "Image processing with scikit-image", short: "scikit-image",
    time: "8 min", source: "packages/scikit-image/index.html",
    intro: "scikit-image provides a broad set of image-processing algorithms designed to work naturally with NumPy arrays, from filtering and segmentation to measurement.",
    takeaways: ["Image operations are array transformations with explicit assumptions.", "Segmentation labels regions or objects in an image.", "Input intensity range and dtype matter to many algorithms.", "Validate a processing pipeline visually and with appropriate measurements."],
  },
  {
    id: "scikit-learn", group: "Packages & practice", title: "Machine learning with scikit-learn", short: "scikit-learn",
    time: "12 min", source: "packages/scikit-learn/index.html",
    intro: "scikit-learn offers consistent tools for machine learning workflows: prepare data, fit an estimator, evaluate it on held-out examples, and improve carefully.",
    takeaways: ["Separate training and test data to estimate how a model generalizes.", "Fit preprocessing only on training data to prevent leakage.", "Use pipelines to keep transformations and estimators together.", "Choose evaluation metrics that match the actual task and costs."],
  },
  {
    id: "matlab-bridge", group: "MATLAB workflows", title: "Move from MATLAB to NumPy", short: "MATLAB → NumPy",
    time: "15 min", source: "intro/numpy/index.html",
    intro: "Python arrays are powerful, but several MATLAB assumptions change: indexing starts at 0, assignment shares memory instead of copying, `*` is element-wise, and 1D vectors have shape `(n,)` rather than `(1, n)`.",
    takeaways: ["Translate MATLAB index 1 to Python index 0; slices exclude their endpoint (`A[0:3]` has 3 items).", "Assignment creates a reference, not a copy: use `b = a.copy()` before mutating `b`.", "1D NumPy arrays have shape `(n,)`, so `.T` has no effect—use `a.reshape(-1, 1)` for a column vector.", "Use `np.where(mask)` instead of `find()`, `scipy.io.loadmat` for `.mat` files, and `np.linalg.solve(A, b)` instead of `inv(A) * b`."],
    translation: [
      { task: "Matrix / element product", matlab: "A * B  /  A .* B", python: "A @ B  /  A * B" },
      { task: "First row / last item", matlab: "A(1, :)  /  v(end)", python: "A[0, :]  /  v[-1]" },
      { task: "Independent copy", matlab: "B = A;", python: "B = A.copy()" },
      { task: "Column vector", matlab: "v(:)", python: "v.reshape(-1, 1)" },
      { task: "Find indices", matlab: "find(x > 0)", python: "np.flatnonzero(x > 0)" },
      { task: "Evenly spaced grid", matlab: "linspace(0, 1, 5)", python: "np.linspace(0, 1, 5)" },
      { task: "Create a zero matrix", matlab: "zeros(2, 3)", python: "np.zeros((2, 3))" },
      { task: "Element-wise powers", matlab: "A.^2", python: "A ** 2" },
      { task: "Conjugate transpose", matlab: "A'", python: "A.conj().T" },
      { task: "Solve linear system", matlab: "A \\ b", python: "np.linalg.solve(A, b)" },
      { task: "Read a labeled CSV", matlab: "readtable('data.csv')", python: "pd.read_csv('data.csv')" },
      { task: "Plot measured data", matlab: "plot(t, y)", python: "ax.plot(t, y)" },
      { task: "Numerical integral", matlab: "integral(f, a, b)", python: "scipy.integrate.quad(f, a, b)" },
      { task: "Solve an ODE", matlab: "ode45(f, tspan, y0)", python: "scipy.integrate.solve_ivp(f, t_span, y0)" },
      { task: "Frequency transform", matlab: "fft(x)", python: "np.fft.fft(x)" },
      { task: "Symbolic derivative", matlab: "diff(f, x)", python: "sympy.diff(f, x)" },
      { task: "Load .mat file", matlab: "load('run.mat')", python: "scipy.io.loadmat('run.mat')" }
    ],
    example: `a = np.array([1.0, 2.0, 3.0])   # shape (3,), NOT (1, 3)
b = a                           # shares memory with a!
c = a.copy()                    # independent copy
col = a.reshape(-1, 1)          # explicit 2D column: shape (3, 1)`,
  },
  {
    id: "linear-algebra", group: "MATLAB workflows", title: "Solve linear systems and least squares", short: "Linear algebra",
    time: "14 min", source: "intro/numpy/index.html",
    intro: "Linear algebra is the workhorse behind simulations, regression, and engineering models. NumPy and SciPy provide tested routines for solving systems, decomposing matrices, and assessing residuals.",
    takeaways: ["Use `np.linalg.solve` for square systems rather than explicitly forming an inverse.", "Use least squares when a system is overdetermined or noisy.", "Inspect residuals and conditioning; a returned answer is not automatically trustworthy.", "Matrix multiplication and element-wise multiplication are different operations."],
    teaching: {
      why: "A linear system Ax=b asks for coefficients x whose weighted combination of A's columns reproduces b. Real measurements are noisy, so an exact solution may not exist. Least squares instead chooses the coefficients that make the total squared prediction error as small as possible.",
      worked: [
        { title: "Build a design matrix", text: "For the model y = mx + c, put x in one column and ones in another. The unknowns are slope and intercept.", code: "A = np.column_stack([x, np.ones_like(x)])\nparams = np.linalg.lstsq(A, y, rcond=None)[0]\nslope, intercept = params" },
        { title: "Check what the fit explains", text: "Predictions are A @ params. Residuals are measured minus predicted values; inspect their size and pattern, not only the fitted coefficients.", code: "residuals = y - A @ params\nsse = residuals @ residuals" }
      ],
      mathematics: "Least squares minimizes ||Ax-b||₂². At a minimum, the residual r=b-Ax is orthogonal to every column of A, giving the normal equations AᵀAx=Aᵀb. In practice, use np.linalg.lstsq rather than forming AᵀA: the latter can magnify conditioning errors.",
      mistakes: [
        { title: "Using an inverse to solve", text: "Computing inv(A) @ b adds work and numerical error. Use solve(A, b) for a square nonsingular system, or lstsq(A, b) for noisy or overdetermined data." },
        { title: "Forgetting the intercept column", text: "A model with a free intercept needs a column of ones. Without it, the fit is forced through the origin." },
        { title: "Treating a small residual as proof of a good model", text: "Residual size alone does not establish that the model assumptions are suitable. Plot residuals against x and time to reveal structure." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For three observations and a straight-line model, what are the dimensions of A, params, and A @ params?", hint: "There are three rows of data, two model coefficients, and one prediction per row." },
        { level: "2 · Apply", prompt: "Fit a line to four noisy points, then compute the residual sum of squares.", hint: "Use a two-column design matrix and compare the predictions with the original y values." },
        { level: "3 · Extend", prompt: "Compare a straight-line and quadratic fit on the same measurements. Which residual plot looks more random, and what complexity cost does the quadratic model add?", hint: "Add an x**2 column; do not choose a model only because its training error is smaller." }
      ]
    },
    visualization: "least-squares",
  },
  {
    id: "dataframes", group: "MATLAB workflows", title: "Tabular data with pandas", short: "Pandas tables",
    time: "15 min", source: "packages/statistics/index.html",
    intro: "For mixed, labelled data, a pandas DataFrame is more suitable than a plain matrix. It gives you named columns, missing-value tools, filtering, grouping, and joins.",
    takeaways: ["Use DataFrames for columns with different meanings or types.", "Filter rows with boolean conditions and select columns by name.", "Use `groupby` to compute summaries per category.", "Make missing-data and type-conversion choices explicit before analysis."],
    example: `df = pd.read_csv(StringIO(csv_text))
df["value"] = pd.to_numeric(df["value"], errors="coerce")
means = df.dropna(subset=["value"]).groupby("sensor")["value"].mean().to_dict()`,
    teaching: {
      why: "A DataFrame is a table with labels and per-column types. Labels make analysis code easier to read than numeric column positions, while explicit cleaning keeps invalid input from quietly becoming a misleading result.",
      worked: [
        { title: "Load, inspect, and coerce", text: "Read a CSV, inspect its columns, then convert the measurement column. Invalid strings become missing values instead of stopping the entire analysis.", code: "df = pd.read_csv(StringIO(csv_text))\ndf['value'] = pd.to_numeric(df['value'], errors='coerce')\nprint(df.dtypes, df.isna().sum())" },
        { title: "Summarize only valid observations", text: "Drop rows missing the measurement before grouping. Keeping the sensor label attached prevents mixing observations from different instruments.", code: "valid = df.dropna(subset=['value'])\nmean_by_sensor = valid.groupby('sensor')['value'].mean()" }
      ],
      mathematics: "A grouped mean for sensor g is x̄_g = (1/n_g)Σᵢ∈g xᵢ. Grouping defines which observations belong together; missing-data policy changes n_g and can bias the estimate if missingness is systematic.",
      mistakes: [
        { title: "Using positional columns after edits", text: "df.iloc[:, 2] can silently refer to a different variable when a file changes. Prefer names such as df['temperature_c'] and validate required columns." },
        { title: "Allowing numeric strings to remain text", text: "A text column may sort lexicographically or fail in calculations. Convert deliberately and count values that became missing." },
        { title: "Dropping every incomplete row automatically", text: "One missing field can discard otherwise useful measurements. Drop rows only for variables required by the specific analysis." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "After coercing invalid readings to missing values, how would you count valid values per sensor?", hint: "Group by the sensor label and count the cleaned measurement column." },
        { level: "2 · Apply", prompt: "Calculate per-sensor mean, sample standard deviation, and valid count from a CSV with a few malformed readings.", hint: "Use one explicit numeric conversion and groupby aggregation; verify the output units." },
        { level: "3 · Extend", prompt: "Compare sensors with unequal sample counts and report uncertainty as well as mean.", hint: "Do not interpret a smaller standard deviation as higher precision without considering n." }
      ]
    },
  },
  {
    id: "data-io", group: "MATLAB workflows", title: "Load, inspect, and save data", short: "Data import/export",
    time: "12 min", source: "intro/language/python_language.html",
    intro: "A dependable analysis starts with a dependable data boundary. Read files with explicit delimiters and headers, inspect shapes and dtypes, validate assumptions, and write derived data with enough context to reuse it.",
    takeaways: ["Choose CSV tools based on whether your data is tabular, numeric, or mixed.", "Check shape, dtypes, missing values, and units immediately after loading.", "Keep raw inputs unchanged and write cleaned data to a new output.", "Use context managers so file handles close reliably."],
    example: `from io import StringIO
arr = np.loadtxt(StringIO(text), delimiter=",", skiprows=1, ndmin=2)`,
    teaching: {
      why: "File import is a scientific boundary: text becomes numbers, rows become observations, and headers define meaning. Validate this boundary before downstream calculations so a parsing mistake cannot masquerade as a scientific result.",
      worked: [
        { title: "Parse a numeric table and preserve dimensions", text: "Skip the header and request at least two dimensions. Without ndmin=2, a one-row file can collapse to a one-dimensional array.", code: "arr = np.loadtxt(StringIO(text), delimiter=',', skiprows=1, ndmin=2)\nassert arr.shape[1] == 2" },
        { title: "Check assumptions before analysis", text: "Report shape, non-finite values, and plausible ranges. Keep the raw file unchanged and write cleaned outputs separately.", code: "print('shape:', arr.shape)\nprint('finite:', np.isfinite(arr).all())\nprint('range:', arr.min(axis=0), arr.max(axis=0))" }
      ],
      mathematics: "A row represents an observation and a column represents a variable. Preserving that mapping is equivalent to preserving the dimensions and units of the mathematical data object; transposing or flattening changes the question being computed.",
      mistakes: [
        { title: "Letting a one-row file change shape", text: "Some parsers squeeze singleton dimensions. Specify ndmin or reshape deliberately, then test both one-row and many-row inputs." },
        { title: "Assuming a successful parse is correct", text: "Wrong delimiters, decimal conventions, units, and header offsets can produce plausible-looking but incorrect numbers. Check a known row and expected ranges." },
        { title: "Overwriting raw measurements", text: "Cleaning should be repeatable. Keep source data immutable and save derived data with a clear name and recorded transformation." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "What shape should a numeric table with one observation and three variables have?", hint: "Treat rows as observations and retain the singleton row dimension." },
        { level: "2 · Apply", prompt: "Write a loader that validates a header and returns a two-dimensional array with finite values.", hint: "Raise a clear error for wrong column count or non-finite fields." },
        { level: "3 · Extend", prompt: "Add metadata recording source filename, units, and cleaning decisions alongside the output.", hint: "A result is reproducible only if its context travels with it." }
      ]
    },
  },
  {
    id: "plotting-workflows", group: "MATLAB workflows", title: "Build clear multi-panel figures", short: "Figure workflows",
    time: "12 min", source: "intro/matplotlib/index.html",
    intro: "Scientific figures are part of the analysis, not decoration. The object-oriented Matplotlib API makes it easier to compose subplots, share scales, add legends, and save reproducible figures.",
    takeaways: ["Create explicit Figure and Axes objects with `plt.subplots`.", "Use a consistent mapping of variables to axes, color, and units.", "Add legends only when series are distinguishable and label every panel.", "Save figures with deliberate size, resolution, and a vector format when needed."],
  },
  {
    id: "calculus", group: "MATLAB workflows", title: "Numerical differentiation and integration", short: "Numerical calculus",
    time: "14 min", source: "intro/scipy/index.html",
    intro: "When a closed-form derivative or integral is unavailable, numerical methods approximate it from function evaluations or sampled data. Step size, sampling, and error checks matter.",
    takeaways: ["Central finite differences are often more accurate than forward differences.", "Use `scipy.integrate` for numerical quadrature and sampled-data integration.", "Refine the step size and compare results to assess numerical error.", "Do not confuse an integral over samples with an antiderivative."],
    teaching: {
      why: "Numerical calculus turns a continuous question into a finite computation. A derivative is a local rate of change; an integral accumulates contributions over an interval. The formulas approximate those limits using nearby function values or small areas.",
      worked: [
        { title: "Approximate a derivative", text: "To estimate the slope at x, evaluate on both sides and divide the change in output by the full horizontal distance.", code: "derivative = (f(x + h) - f(x - h)) / (2 * h)" },
        { title: "Approximate an integral", text: "Partition [a, b] into narrow intervals. A midpoint rule estimates each strip using the function at its center, then adds strip areas.", code: "dx = (b - a) / n\narea = dx * sum(f(a + (i + 0.5) * dx) for i in range(n))" }
      ],
      mathematics: "The central difference has truncation error proportional to h² for a smooth function. Making h smaller initially improves accuracy, but floating-point cancellation eventually dominates. For integration, the midpoint rule error also decreases as the intervals are refined, provided the function is sufficiently smooth.",
      mistakes: [
        { title: "Choosing an extremely tiny step", text: "Subtraction of nearly equal floating-point values loses significant digits. Compare several step sizes instead of assuming the smallest is best." },
        { title: "Mixing sample spacing and sample count", text: "An integral over samples needs the actual spacing dx (or x coordinates); summing sample values alone has the wrong units and scale." },
        { title: "Ignoring endpoint behavior", text: "Sharp jumps or singularities can defeat a coarse rule. Refine the grid and compare estimates or use adaptive quadrature." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Estimate the derivative of x² at x=3 using h=0.1. Compare it with the exact derivative.", hint: "The exact derivative is 2x; use evaluations at 3.1 and 2.9." },
        { level: "2 · Apply", prompt: "Approximate the area under sin(x) from 0 to π with 10, 100, and 1000 midpoint intervals.", hint: "The exact integral is 2. Compare how the error changes as n grows." },
        { level: "3 · Extend", prompt: "Create a convergence table for forward and central differences across h values from 10⁻¹ to 10⁻⁸.", hint: "Plot absolute error on logarithmic axes; look for the point where roundoff stops improvement." }
      ]
    },
    visualization: "finite-difference",
  },
  {
    id: "ode-modeling", group: "MATLAB workflows", title: "Simulate ordinary differential equations", short: "ODE simulation",
    time: "16 min", source: "intro/scipy/index.html",
    intro: "Many models describe how a state changes over time: cooling, chemical reactions, population dynamics, or mechanical motion. `scipy.integrate.solve_ivp` advances an initial state according to a derivative function.",
    takeaways: ["Write the model as `dy/dt = f(t, y)` and specify an initial condition.", "Choose the time span and evaluation points deliberately.", "Check solver success and compare results across tolerances.", "For coupled equations, represent the state as a vector."],
    teaching: {
      why: "An ODE specifies a rate, not the future state directly. A numerical solver repeatedly uses local rate information to advance an initial condition. Accuracy depends on the model, tolerances, and whether the requested output grid resolves the behavior.",
      worked: [
        { title: "Translate the physical rule", text: "For cooling toward ambient temperature Tₐ, the temperature difference decays at a rate proportional to itself.", code: "dT/dt = -k * (T - T_ambient)" },
        { title: "Pass state and time to the solver", text: "The solver expects a function f(t, y) and an initial state. For this one-state system, y[0] is the current temperature.", code: "sol = solve_ivp(lambda t, y: [-k * (y[0] - ambient)],\n                 (times[0], times[-1]), [initial], t_eval=times)\nassert sol.success\nvalues = sol.y[0]" }
      ],
      mathematics: "For dT/dt = -k(T-Tₐ), the exact solution is T(t)=Tₐ+(T₀-Tₐ)e⁻ᵏᵗ. This analytic case is a valuable numerical check: compare the solver output with the formula and tighten tolerances if the discrepancy is too large.",
      mistakes: [
        { title: "Returning the wrong state shape", text: "solve_ivp expects the derivative to have one value per state variable. A scalar return is not the same as a one-element list for a one-state system." },
        { title: "Assuming t_eval controls solver steps", text: "t_eval chooses output times; the adaptive solver can take different internal steps. Use tolerances and max_step to control integration behavior." },
        { title: "Ignoring solver status", text: "Always check sol.success and inspect sol.message before treating a partial trajectory as a valid result." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "If a concentration halves every 4 minutes, what decay constant k gives C(t)=C₀e⁻ᵏᵗ?", hint: "Set e⁻⁴ᵏ = 1/2 and solve for k." },
        { level: "2 · Apply", prompt: "Simulate cooling from 90°C toward 20°C and compare against the exact exponential solution.", hint: "Use a constant ambient temperature and calculate the closed-form value at the same t_eval points." },
        { level: "3 · Extend", prompt: "Model two coupled species that convert into one another. Check conservation of their total amount over time.", hint: "Represent both concentrations in y and return both derivatives; use an invariant as a test." }
      ]
    },
    example: `sol = solve_ivp(lambda t, y: [-rate * y[0]], (times[0], times[-1]), [initial], t_eval=times)
values = sol.y[0]   # shape matches times`,
  },
  {
    id: "signal-spectrum", group: "MATLAB workflows", title: "Analyze frequency content with FFT", short: "FFT & spectra",
    time: "14 min", source: "intro/scipy/index.html",
    intro: "The Fourier transform reveals periodic components hidden in a time-domain signal. Correct frequency analysis depends on sample spacing, record length, and handling the zero-frequency component.",
    takeaways: ["Use `rfft` for real-valued signals and `rfftfreq` for its frequency axis.", "The sample rate determines the Nyquist frequency.", "Windowing can reduce spectral leakage when a signal does not fit an integer number of cycles.", "Distinguish amplitude spectra, power spectra, and power spectral density."],
    teaching: {
      why: "A signal can be described as a sum of sinusoids. The discrete Fourier transform measures how much of each discrete frequency is present in a finite sample. The FFT is an efficient algorithm for computing those same coefficients.",
      worked: [
        { title: "Construct a sampled signal", text: "Sampling a 5 Hz sine wave at 100 samples per second gives 20 samples per cycle. The time spacing is the reciprocal of the sample rate.", code: "sample_rate = 100\nsamples = np.arange(200)\ntime = samples / sample_rate\nsignal = np.sin(2 * np.pi * 5 * time)" },
        { title: "Map FFT bins back to hertz", text: "Use the same sample spacing when constructing frequencies. Ignore the DC bin when searching for an oscillation.", code: "freq = np.fft.rfftfreq(len(signal), d=1 / sample_rate)\namplitude = np.abs(np.fft.rfft(signal))\npeak_hz = freq[1 + np.argmax(amplitude[1:])]" }
      ],
      mathematics: "For N equally spaced samples with spacing Δt, FFT bin k represents fₖ = k/(NΔt). The highest uniquely represented frequency is the Nyquist frequency fₛ/2. Frequencies above it fold into lower frequencies (aliasing); a finite record can also spread a tone across bins (spectral leakage).",
      mistakes: [
        { title: "Using the wrong frequency spacing", text: "Passing 1/sample_rate as d is essential. The raw FFT index is a bin number, not a frequency in hertz." },
        { title: "Selecting the DC component", text: "A constant offset creates energy at 0 Hz. Exclude bin zero when searching for a periodic component." },
        { title: "Trusting a peak above Nyquist", text: "Sampling cannot distinguish every high-frequency input. Increase the sample rate or use an analog anti-alias filter before acquisition." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "A 256-sample record is collected at 128 Hz. What is the frequency spacing between FFT bins and the Nyquist frequency?", hint: "Use Δf=fₛ/N and f_N=fₛ/2." },
        { level: "2 · Apply", prompt: "Find both tones in a signal containing 8 Hz and 20 Hz sinusoids.", hint: "Inspect multiple local peaks rather than only the global maximum." },
        { level: "3 · Extend", prompt: "Compare the spectrum of a tone containing an integer number of cycles with a non-integer number of cycles; then apply a Hann window.", hint: "Normalize window effects before comparing amplitudes." }
      ]
    },
    visualization: "sampling",
    example: `freqs = np.fft.rfftfreq(len(signal), d=1 / sample_rate)
amps = np.abs(np.fft.rfft(signal))
# Ignore DC bin at index 0:
peak_idx = 1 + np.argmax(amps[1:])`,
  },
  {
    id: "signal-filtering", group: "MATLAB workflows", title: "Filter noisy signals", short: "Signal filtering",
    time: "15 min", source: "intro/scipy/index.html",
    intro: "Filtering can suppress unwanted frequency components, but every filter changes the signal. Design a filter from the sample rate and cutoff, then inspect phase, edge behavior, and the result in both time and frequency domains.",
    takeaways: ["Normalize cutoff frequencies using the sampling rate or pass `fs` explicitly.", "Use second-order sections for numerically stable IIR filter implementations.", "Zero-phase filtering is useful offline but cannot be used causally in real time.", "Always compare filtered and raw signals and document filter settings."],
    teaching: {
      why: "A filter changes a signal according to frequency. A low-pass filter preserves slow variation while attenuating faster components; choosing a cutoff is therefore a modeling decision about what counts as signal versus noise.",
      worked: [
        { title: "Design using physical units", text: "Pass the sample rate with the cutoff so the API interprets the frequency in hertz. Second-order sections are a numerically robust representation.", code: "sos = butter(4, cutoff_hz, btype='low', fs=sample_rate, output='sos')\nfiltered = sosfiltfilt(sos, signal)" },
        { title: "Compare before and after", text: "Plot raw and filtered traces, inspect edge transients, and compare their spectra. A smoother trace is not automatically a more truthful one.", code: "ax.plot(time, signal, alpha=0.4, label='Raw')\nax.plot(time, filtered, label='Filtered')\nax.legend()" }
      ],
      mathematics: "For a linear time-invariant filter, each sinusoidal input is scaled and phase-shifted according to the frequency response H(f). A low-pass design aims for |H(f)|≈1 below its passband and smaller magnitude above its stopband. Forward-backward filtering cancels phase delay offline but is not causal.",
      mistakes: [
        { title: "Confusing normalized frequency with hertz", text: "Without fs, many filter APIs expect a normalized cutoff relative to Nyquist. Passing the physical sample rate avoids unit mistakes." },
        { title: "Filtering above Nyquist", text: "A digital cutoff must be below half the sample rate. Validate this before designing the filter." },
        { title: "Ignoring edge artifacts", text: "Padding and initialization affect the beginning and end of filtered records. Inspect edges and avoid interpreting them as measured behavior." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "At a sample rate of 200 Hz, what is the Nyquist frequency?", hint: "The Nyquist frequency is half the sample rate." },
        { level: "2 · Apply", prompt: "Filter a 2 Hz signal contaminated by a 25 Hz tone and quantify attenuation of each component.", hint: "Measure amplitudes away from the boundary transients before and after filtering." },
        { level: "3 · Extend", prompt: "Compare a causal filter with forward-backward filtering and explain the phase and latency trade-off.", hint: "A zero-phase offline method uses future samples and is not suitable for real-time control." }
      ]
    },
    example: `sos = butter(4, cutoff, btype="low", fs=sample_rate, output="sos")
clean = sosfiltfilt(sos, signal)`,
  },
  {
    id: "systems", group: "MATLAB workflows", title: "Model a dynamical system", short: "Systems modeling",
    time: "16 min", source: "advanced/mathematical_optimization/index.html",
    intro: "A dynamical system combines a state, parameters, and a rule for how the state evolves. Turning a second-order model into a first-order state vector lets you simulate it with general ODE solvers.",
    takeaways: ["Represent position and velocity as a state vector for a second-order system.", "Damping and natural frequency determine transient response.", "Compare simulated behavior against limiting cases and physical expectations.", "Keep model parameters and solver settings separate from plotting code."],
    example: `def rhs(t, state):
    pos, vel = state
    return [vel, -2 * damping * omega * vel - (omega ** 2) * pos]
sol = solve_ivp(rhs, (times[0], times[-1]), [initial_position, 0.0], t_eval=times)`,
  },
  {
    id: "stats-inference", group: "Statistics & probability", title: "Estimate uncertainty with confidence intervals", short: "Confidence intervals",
    time: "15 min", source: "packages/statistics/index.html",
    intro: "A statistic describes a sample; inference quantifies what the sample can tell you about a population. Confidence intervals and tests depend on assumptions that should be stated and checked.",
    takeaways: ["Use standard error to describe uncertainty in an estimate, not the spread of raw observations.", "A t interval accounts for estimating variance from a finite sample.", "A p-value is not the probability that a hypothesis is true.", "Report effect sizes and intervals alongside test results."],
    teaching: {
      why: "Measurements vary even when the underlying process is stable. An estimate summarizes the sample; an interval communicates how much uncertainty remains about the population quantity under a model and sampling assumptions.",
      worked: [
        { title: "Separate spread from uncertainty", text: "The sample standard deviation describes variation among readings. The standard error describes the estimated mean's sampling variability.", code: "s = np.std(values, ddof=1)\nse_mean = s / np.sqrt(len(values))" },
        { title: "Use a t interval for an unknown variance", text: "When the population standard deviation is unknown, estimate it from the sample and use a Student t critical value with n−1 degrees of freedom.", code: "critical = t.ppf((1 + confidence) / 2, df=len(values) - 1)\nlo, hi = mean - critical * se_mean, mean + critical * se_mean" }
      ],
      mathematics: "For independent observations with finite variance, SE( x̄ ) = s/√n. A two-sided t interval is x̄ ± t₁₋α/₂,ₙ₋₁ · SE. Its long-run coverage is approximately 1−α when the assumptions are reasonable; it is not a probability statement about this fixed interval after observing the data.",
      mistakes: [
        { title: "Dividing the sample spread by n", text: "The standard error divides s by √n, not n. A larger sample improves precision more slowly than a linear factor." },
        { title: "Using ddof=0 for a sample estimate", text: "The sample standard deviation generally uses ddof=1 to account for estimating the mean from the same data." },
        { title: "Interpreting a confidence interval as a guarantee", text: "A 95% procedure covers the true parameter in about 95% of repeated valid samples; it does not guarantee this one interval contains it." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "If sample size increases from 25 to 100 while spread stays the same, how does the standard error change?", hint: "Compare the square roots of the sample sizes." },
        { level: "2 · Apply", prompt: "Compute and interpret a 95% t interval for the mean of at least five sensor readings.", hint: "State the units, sample size, estimate, interval, and assumptions." },
        { level: "3 · Extend", prompt: "Compare two groups with a confidence interval for their difference; explain why overlap of separate intervals is not itself a definitive test.", hint: "Estimate the difference directly and calculate its standard error." }
      ]
    },
    example: `arr = np.asarray(values, dtype=float)
se = np.std(arr, ddof=1) / np.sqrt(len(arr))
lo, hi = t.interval(confidence, df=len(arr) - 1, loc=np.mean(arr), scale=se)`,
  },
  {
    id: "regression", group: "Statistics & probability", title: "Fit and diagnose regression models", short: "Regression",
    time: "15 min", source: "packages/statistics/index.html",
    intro: "Regression estimates how a response changes with predictors. Fitting is only the first step: residual structure, feature scaling, data leakage, and uncertainty shape whether the model is useful.",
    takeaways: ["Least squares minimizes the sum of squared residuals.", "Plot residuals to detect nonlinearity or changing variance.", "Do not evaluate a model on the data used to choose or fit it.", "Use a design matrix with an explicit intercept when required."],
    teaching: {
      why: "Regression is a model of conditional patterns, not a machine that proves causation. A line gives a compact prediction rule; residual analysis checks whether its assumptions leave a systematic pattern unexplained.",
      worked: [
        { title: "Fit and predict", text: "Estimate coefficients on observations, then calculate predictions and residuals for those same x values.", code: "design = np.column_stack([x, np.ones_like(x)])\nslope, intercept = np.linalg.lstsq(design, y, rcond=None)[0]\npredicted = slope * x + intercept\nresidual = y - predicted" },
        { title: "Diagnose before interpreting", text: "Plot residuals against fitted values and the predictor. Curvature suggests a missing nonlinear pattern; a funnel suggests changing variance.", code: "ax.scatter(predicted, residual)\nax.axhline(0, color='black', linewidth=1)\nax.set(xlabel='Fitted value', ylabel='Residual')" }
      ],
      mathematics: "Ordinary least squares chooses β to minimize Σᵢ(yᵢ−xᵢᵀβ)². Under independent, mean-zero errors with constant variance, coefficients are unbiased and their uncertainty can be estimated. Correlated errors, outliers, or a wrong functional form can invalidate naive intervals.",
      mistakes: [
        { title: "Reporting only R²", text: "A high R² does not establish predictive accuracy or a valid model. Inspect residuals and evaluate predictions on data not used to fit." },
        { title: "Extrapolating far beyond observations", text: "A fitted trend is supported only over the observed predictor range unless additional scientific theory justifies extrapolation." },
        { title: "Confusing association with causation", text: "A regression slope can reflect confounding, selection, or reverse causality. A causal claim needs an appropriate study design." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For a fitted line, what does a residual of −2 mean when the measurement is 7?", hint: "Residual is observed minus predicted." },
        { level: "2 · Apply", prompt: "Fit a line and produce both a data-plus-fit plot and a residual plot.", hint: "Use shared model predictions; include a zero reference line in the residual plot." },
        { level: "3 · Extend", prompt: "Use a held-out test set to compare a linear and quadratic model without leaking test data into fitting.", hint: "Split before model selection and report a metric in the target's units." }
      ]
    },
    example: `A = np.column_stack([x, np.ones_like(x)])
slope, intercept = np.linalg.lstsq(A, y, rcond=None)[0]`,
  },
  {
    id: "reproducible", group: "MATLAB workflows", title: "Make numerical experiments reproducible", short: "Reproducible experiments",
    time: "10 min", source: "advanced/debugging/index.html",
    intro: "Scientific results should be possible to rerun and verify. Separate analysis steps, control randomness, record parameters, and test the assumptions your code depends on.",
    takeaways: ["Use a local random generator with a recorded seed.", "Keep inputs, parameters, and outputs explicit.", "Test edge cases and scientific invariants, not only one expected number.", "Record package versions and the steps needed to reproduce a result."],
  },
  {
    id: "capstone-workflow", group: "Statistics & probability", title: "Capstone: analyze an experiment", short: "Experiment capstone",
    time: "25 min", source: "packages/statistics/index.html",
    intro: "Take a small temperature experiment from raw CSV text to a checked linear model, a confidence interval, a figure, and a short scientific report. You will make each decision explicit so another person can reproduce your analysis.",
    takeaways: ["Separate loading, validation, analysis, and presentation into testable functions.", "Use scientific libraries for the numerical heavy lifting.", "Make units, assumptions, and uncertainty visible in the output.", "A reproducible analysis should run from raw input to saved result without manual steps."],
    project: {
      scenario: "A temperature sensor is warmed over time. The CSV includes a few missing or invalid readings. Estimate the warming trend, quantify uncertainty in its slope, and report what the data support without overstating causality.",
      dataset: "time_min,temperature_c\n0,20.1\n1,20.3\n2,20.4\n3,20.7\n4,20.8\n5,21.1\n6,21.3\n7,21.4\n8,21.8\n9,21.9\n10,invalid\n11,22.3\n12,",
      stages: [
        { title: "1 · Import and inspect", detail: "Read the headered CSV, verify required columns and units, and inspect row count and missing values before fitting." },
        { title: "2 · Clean paired readings", detail: "Convert both columns to numeric values and keep only rows where time and temperature are finite. Never drop a value from one column without its matching value in the other." },
        { title: "3 · Fit and check the model", detail: "Build a slope-and-intercept design matrix, fit with least squares, calculate predictions and residuals, and inspect whether residuals show a pattern." },
        { title: "4 · Quantify uncertainty", detail: "Use the residual variance and Student's t distribution to calculate a confidence interval for the slope. State the assumptions and units." },
        { title: "5 · Visualize the evidence", detail: "Plot the cleaned observations, fitted line, and confidence band. Label axes with units and include a legend." },
        { title: "6 · Write a reproducible report", detail: "Document the question, cleaning rule, model, valid sample count, slope and interval, diagnostics, limitations, and a cautious conclusion." }
      ],
      mathematics: "For yᵢ = β₀ + β₁xᵢ + εᵢ, least squares estimates β₁ and β₀ by minimizing residual sum of squares. With n valid points, the residual variance estimate has n−2 degrees of freedom. The standard error of the slope is s/√Σ(xᵢ−x̄)²; the t interval is β̂₁ ± t*·SE(β̂₁)."
    },
  },
  {
    id: "quadrature", group: "MATLAB workflows", title: "Numerical quadrature", short: "Numerical integration",
    time: "12 min", source: "intro/scipy/index.html",
    intro: "For a function you can evaluate anywhere, quadrature estimates the definite integral directly. SciPy returns both an estimate and an error estimate, which you should use when judging the result.",
    takeaways: ["Use `scipy.integrate.quad` for scalar-valued functions over an interval.", "Check the reported integration error against your accuracy needs.", "Split or transform difficult integrals when the integrand has sharp features.", "Validate numerical integration against an analytic result when possible."],
    example: `estimate, abs_error = quad(function, lower, upper)`,
    teaching: {
      why: "An integral adds infinitely many infinitesimal contributions in mathematics; a numerical method must approximate that accumulation with a finite number of function evaluations. Adaptive quadrature spends evaluations where the function is harder to approximate.",
      worked: [
        { title: "Integrate a known function", text: "Ask SciPy for both the estimate and its absolute error estimate, then compare with a known answer when one is available.", code: "estimate, error = quad(lambda x: x**2, 0, 2)\n# Exact value: 8/3" },
        { title: "Check the scale of the error", text: "The error estimate is not a universal guarantee; compare it with the tolerance your application requires and validate difficult cases independently.", code: "if error > 1e-8:\n    raise RuntimeError('Integration accuracy is insufficient')" }
      ],
      mathematics: "A definite integral is the limit of sums Σ f(xᵢ*)Δx as the maximum interval width approaches zero. For smooth functions, composite midpoint error decreases quadratically with step size; adaptive methods estimate local error and refine intervals selectively.",
      mistakes: [
        { title: "Confusing integral and average", text: "The integral scales with interval width. Divide by b−a only when you want the average function value over the interval." },
        { title: "Ignoring discontinuities", text: "A single adaptive interval may struggle across a jump or singularity. Split the interval at known discontinuities or transform the problem." },
        { title: "Trusting the error estimate blindly", text: "Numerical error estimates rely on algorithmic assumptions. Compare tolerances, known solutions, and independent formulations for consequential results." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "Use quadrature to compute the area under x² from 0 to 2 and compare it with the antiderivative result.", hint: "The exact integral is [x³/3]₀²." },
        { level: "2 · Apply", prompt: "Integrate a measured force curve over displacement to estimate work, preserving the units.", hint: "Check whether your input is a callable function or sampled data; choose quad or a sampled-data integrator accordingly." },
        { level: "3 · Extend", prompt: "Integrate a sharply peaked function and compare default settings with tighter tolerances and interval splitting.", hint: "Report both estimate and error, and explain where the method spent refinement." }
      ]
    },
  },
  {
    id: "symbolic-calculus", group: "MATLAB workflows", title: "Symbolic integration and limits", short: "Symbolic calculus",
    time: "12 min", source: "packages/sympy.html",
    intro: "SymPy handles exact calculus when an expression is available: derivatives, antiderivatives, definite integrals, and limits. It complements numerical methods, especially for deriving and checking formulas.",
    takeaways: ["Use `sympy.integrate` for symbolic or definite integrals.", "Keep exact rational values when deriving formulas.", "An unevaluated symbolic result can be meaningful when no closed form exists.", "Compare symbolic results with numerical evaluation to catch modeling mistakes."],
  },
  {
    id: "control-systems", group: "MATLAB workflows", title: "Work with linear control systems", short: "Control systems",
    time: "16 min", source: "intro/scipy/index.html",
    intro: "SciPy's signal module can represent continuous-time linear systems and compute their step responses. This covers useful LTI analysis, while advanced control design may require a dedicated control-systems package.",
    takeaways: ["A transfer function describes a linear time-invariant system in the Laplace domain.", "Use `scipy.signal.TransferFunction` and `signal.step` for basic response analysis.", "Compare steady-state gain, transient time, and overshoot to understand system behavior.", "SciPy is not a full replacement for MATLAB's Control System Toolbox or Simulink."],
    example: `sys = TransferFunction([gain], [time_constant, 1.0])
_, response = step(sys, T=times)`,
    teaching: {
      why: "A transfer function summarizes how a linear time-invariant system maps an input to an output. Its poles encode natural response modes; its zeros shape how inputs are transmitted. A step response makes transient and steady-state behavior visible.",
      worked: [
        { title: "Read a first-order model", text: "For G(s)=K/(τs+1), the DC gain is K and the time constant τ sets the response speed. At t=τ, the step response has reached about 63% of its final value.", code: "system = TransferFunction([gain], [time_constant, 1])\ntime, response = step(system, T=times)" },
        { title: "Check physical expectations", text: "Compare the steady-state response to the DC gain and vary τ to see how quickly the output approaches it.", code: "assert abs(response[-1] - gain) < tolerance\n# Larger time_constant -> slower response" }
      ],
      mathematics: "For a unit step, Y(s)=G(s)/s. With G(s)=K/(τs+1), inverse Laplace transformation gives y(t)=K(1−e⁻ᵗ/τ) for t≥0. The stable pole at −1/τ controls exponential decay of the transient.",
      mistakes: [
        { title: "Confusing numerator and denominator coefficients", text: "TransferFunction accepts descending powers of s. A first-order denominator τs+1 is represented by [τ, 1], not [1, τ]." },
        { title: "Using a time grid too short to show settling", text: "A response can appear incomplete if the requested interval is only a fraction of several time constants." },
        { title: "Assuming SciPy replaces every control toolbox", text: "Basic LTI response analysis is available, but advanced design, block diagrams, and Simulink workflows may need python-control or another tool." }
      ],
      practice: [
        { level: "1 · Understand", prompt: "For gain 3 and time constant 2 s, what steady-state value and approximate 63% time should you expect?", hint: "Read K and τ directly from the transfer function." },
        { level: "2 · Apply", prompt: "Plot step responses for two gains and two time constants; label the units and compare settling speed.", hint: "Change one parameter at a time to isolate its effect." },
        { level: "3 · Extend", prompt: "Add a pole or damping to a second-order system and relate pole locations to overshoot and settling.", hint: "Check stability from pole real parts and verify the response over a sufficiently long time grid." }
      ]
    },
  }
];

const supplementaryTeaching = {
  ecosystem: {
    why: "Scientific analysis is a chain of transformations: read measurements, represent them, calculate a quantity, and communicate the result. Each library focuses on one kind of work, so clear boundaries make an analysis easier to test and change.",
    worked: [
      { title: "Turn a file into a numerical question", text: "Read a column of temperatures, convert its values to an array, and calculate a summary. Keep units attached to the interpretation.", code: "values = np.loadtxt('temperatures.csv', delimiter=',', skiprows=1)\nmean_c = np.mean(values)\nprint(f'Mean temperature: {mean_c:.2f} °C')" },
      { title: "Show the distribution, not just one number", text: "A mean hides variation. Plot the observations so unusual values or multiple clusters are visible.", code: "fig, ax = plt.subplots()\nax.plot(values, 'o')\nax.set(xlabel='Observation', ylabel='Temperature (°C)')" }
    ],
    mathematics: "The arithmetic mean x̄ = (1/n)Σxᵢ compresses n observations into one estimate. A plot preserves information about spread, shape, and order that the mean discards.",
    mistakes: [
      { title: "Treating a library as the whole workflow", text: "NumPy can calculate a mean, but it does not decide whether the data are valid or the chosen summary answers the scientific question." },
      { title: "Ignoring units at library boundaries", text: "A numeric array does not remember whether a value is seconds, minutes, or milliseconds. Record and validate units explicitly." },
      { title: "Reporting only a summary", text: "A point estimate can hide outliers and trends. Inspect the raw values and visualize them before drawing conclusions." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Which tool would you use to store a rectangular numeric matrix, and which to make a labeled plot?", hint: "Think about the library whose core object is an ndarray and the one whose core objects are Figure and Axes." },
      { level: "2 · Apply", prompt: "Load a column of measurements, remove invalid values, calculate its mean and median, and make a labeled plot.", hint: "Validate the loaded data before passing it to NumPy summaries." },
      { level: "3 · Extend", prompt: "Build a short notebook or script that saves a cleaned dataset, a figure, and a text summary from one raw input.", hint: "Keep loading, analysis, and presentation as separate steps so each can be checked." }
    ]
  },
  python: {
    why: "Python names refer to objects. Assignment binds a name; it does not necessarily copy the object. This distinction explains why mutable containers can be changed through more than one name.",
    worked: [
      { title: "Transform a measurement list", text: "Use a comprehension to convert units while preserving the original values and their order.", code: "celsius = [20.0, 21.5, 19.8]\nkelvin = [value + 273.15 for value in celsius]" },
      { title: "Notice object aliasing", text: "Both names below refer to the same list. Mutating through either name changes the shared object.", code: "original = [1, 2]\nalias = original\nalias.append(3)\n# original is now [1, 2, 3]\nindependent = original.copy()" }
    ],
    mathematics: "A comprehension applies a function f to each element: [f(x) for x in data]. It preserves element order and, absent filtering, the length of the input sequence.",
    mistakes: [
      { title: "Confusing assignment with copying", text: "Writing b = a does not copy a list or dictionary. Use a copy method when independent mutable state is needed." },
      { title: "Using integer identity for comparison", text: "Use == to compare values and is only to test whether two names refer to the same object." },
      { title: "Changing a collection while iterating over it", text: "Removing items from a list during its iteration can skip values. Build a new filtered list instead." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What is the difference between x == y and x is y for two lists?", hint: "One compares values; the other compares object identity." },
      { level: "2 · Apply", prompt: "Convert a list of Celsius readings to Fahrenheit, keeping only finite readings and the original order.", hint: "Use a filtered comprehension and the conversion formula F = 9C/5 + 32." },
      { level: "3 · Extend", prompt: "Write a function that returns a new dictionary of measurements converted to SI units without mutating its input.", hint: "Test both the returned values and that the original mapping is unchanged." }
    ]
  },
  "python-workflow": {
    why: "A reproducible project needs more than working code: it needs a known interpreter, dependencies, inputs, and a repeatable command. A virtual environment isolates dependencies so one project does not unexpectedly alter another.",
    worked: [
      { title: "Create an isolated project", text: "Create and activate a virtual environment, then install only the libraries this analysis needs.", code: "py -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1\npython -m pip install numpy pandas" },
      { title: "Record and rerun dependencies", text: "Save installed versions in a requirements file and use a script entry point so the same analysis can be run again.", code: "python -m pip freeze > requirements.txt\npython analysis.py" }
    ],
    mathematics: "The numerical result is a function of both data and software: result = A(data, code, package versions, settings). Changing a dependency can change algorithm defaults or numerical behavior, so the environment is part of the experiment.",
    mistakes: [
      { title: "Installing into the wrong interpreter", text: "A bare pip command may target a different Python than the one running the script. Prefer python -m pip to bind installation to that interpreter." },
      { title: "Relying on an interactive session", text: "Notebook state can conceal missing imports or cells run out of order. Restart the kernel and run all cells before sharing a result." },
      { title: "Committing environment directories", text: "Virtual environments are machine-specific and large. Keep environment folders out of version control; record dependency requirements instead." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why can installing a package globally break an unrelated project?", hint: "Consider that two projects may require incompatible versions of the same dependency." },
      { level: "2 · Apply", prompt: "Create a fresh environment from a requirements file and run an analysis script from a clean terminal.", hint: "Verify which interpreter is active before installing or running code." },
      { level: "3 · Extend", prompt: "Document a project so another person can recreate its environment and reproduce one saved output.", hint: "Include setup, exact run command, input provenance, and expected output checks." }
    ]
  },
  "python-control": {
    why: "A loop repeatedly applies a rule; a conditional decides which rule applies. Keeping the decision at the center of the loop makes boundary behavior explicit and testable.",
    worked: [
      { title: "Classify readings in one pass", text: "Count values below a threshold and values at or above it. A single pass takes time proportional to the number of readings.", code: "counts = {'below': 0, 'at_or_above': 0}\nfor value in readings:\n    key = 'below' if value < threshold else 'at_or_above'\n    counts[key] += 1" },
      { title: "Check conservation of count", text: "Every input should enter exactly one category. This invariant catches missed boundary cases.", code: "assert counts['below'] + counts['at_or_above'] == len(readings)" }
    ],
    mathematics: "For mutually exclusive categories C₁…Cₖ that cover all observations, Σ count(Cⱼ) = n. A correct classifier must assign every observation once and only once.",
    mistakes: [
      { title: "Leaving the threshold undefined", text: "Specify whether equality belongs to the lower or upper category; use < versus <= consistently." },
      { title: "Looping over indices unnecessarily", text: "Iterate over values directly unless the index is part of the rule. enumerate gives both when needed." },
      { title: "Using range with the wrong endpoint", text: "range(stop) excludes stop. Prefer direct iteration for data and test empty and one-item inputs." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "For a threshold of 5, where should the value 5 go if the rule is value < threshold versus otherwise?", hint: "Equality makes the first condition false." },
      { level: "2 · Apply", prompt: "Count valid, low, and high sensor readings in one pass, defining exactly how equality is treated.", hint: "Use mutually exclusive branches and verify the counts sum to the number of valid readings." },
      { level: "3 · Extend", prompt: "Group a sequence of values into bins with explicit lower-inclusive and upper-exclusive boundaries.", hint: "Test values exactly on each boundary and the final right edge." }
    ]
  },
  "python-functions": {
    why: "A function defines a contract between its caller and its implementation: required inputs, permitted values, and returned result. A clear contract lets a function be tested independently of the rest of an analysis.",
    worked: [
      { title: "Validate before calculating", text: "Reject an empty sequence explicitly; otherwise compute a stable set of summary values and return them rather than printing.", code: "def summarize(values):\n    if not values:\n        raise ValueError('values must not be empty')\n    return {'count': len(values), 'mean': sum(values) / len(values)}" },
      { title: "Test normal and boundary behavior", text: "Test an ordinary case, an empty case, and whether the function accidentally changes caller-owned data.", code: "data = [2.0, 4.0]\nresult = summarize(data)\nassert result['mean'] == 3.0\nassert data == [2.0, 4.0]" }
    ],
    mathematics: "A summary function maps a data sequence x₁…xₙ to a result, such as (n, x̄), where x̄ = Σxᵢ/n. For n=0 the mean is undefined, so the function must choose and document a policy.",
    mistakes: [
      { title: "Printing instead of returning", text: "Printed output is difficult for callers to reuse or test. Return values and leave presentation to the caller." },
      { title: "Using a mutable default argument", text: "Default lists and dictionaries are created once and shared between calls. Use None as a sentinel and create a fresh object inside." },
      { title: "Catching every exception", text: "A broad except can hide programming errors. Validate expected bad inputs and let unexpected failures remain visible." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What should a mean function do for an empty list, and why?", hint: "The arithmetic mean divides by n; decide how your API communicates an undefined result." },
      { level: "2 · Apply", prompt: "Write and test a function returning count, mean, and sample standard deviation; reject fewer than two observations.", hint: "Use ddof=1 for the sample standard deviation and raise ValueError for invalid length." },
      { level: "3 · Extend", prompt: "Design a function that accepts readings and an optional unit conversion without mutating the input.", hint: "Define parameters, return shape, error behavior, and test the default and custom conversion." }
    ]
  },
  matplotlib: {
    why: "A plot is a visual encoding of quantities. An Axes maps data coordinates into screen coordinates; labels, units, limits, and scales tell the reader how to interpret that mapping.",
    worked: [
      { title: "Plot observations with measurement uncertainty", text: "Use error bars when each observation has a known uncertainty, and label both axes with units.", code: "fig, ax = plt.subplots()\nax.errorbar(time_s, temperature_c, yerr=uncertainty_c, fmt='o')\nax.set(xlabel='Time (s)', ylabel='Temperature (°C)')" },
      { title: "Save a reproducible figure", text: "Saving the Figure object avoids relying on whichever figure happens to be active in an interactive session.", code: "fig.tight_layout()\nfig.savefig('temperature.png', dpi=180, bbox_inches='tight')" }
    ],
    mathematics: "For data point (xᵢ, yᵢ), an error bar may show yᵢ ± uᵢ. The meaning of uᵢ—standard deviation, standard error, or confidence interval—must be stated; these quantities are not interchangeable.",
    mistakes: [
      { title: "Leaving out units", text: "A numeric axis without units is ambiguous. Include units in labels and make any unit conversion explicit." },
      { title: "Connecting unordered observations", text: "A line implies an order or continuity. Sort by x or use a scatter plot when points are independent." },
      { title: "Using a misleading axis range", text: "Truncated ranges can exaggerate differences. Choose limits that preserve context and explain deliberate zooming." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "When is a line plot more appropriate than a scatter plot?", hint: "Consider whether the horizontal coordinate is ordered and intermediate values are meaningful." },
      { level: "2 · Apply", prompt: "Create a two-panel figure of raw observations and residuals with units, a legend, and a zero reference line.", hint: "Use explicit axes from plt.subplots and label each panel independently." },
      { level: "3 · Extend", prompt: "Compare two experiments with different uncertainties without implying that uncertainty bars are raw-data ranges.", hint: "State what each uncertainty interval represents and use a consistent visual scale." }
    ]
  },
  scipy: {
    why: "SciPy provides tested numerical algorithms, but each routine encodes assumptions about the problem. Choosing the right submodule and validating outputs matters as much as calling the function.",
    worked: [
      { title: "Solve a scalar minimization problem", text: "Express the objective as a callable, provide a physically plausible interval, and inspect the optimizer status.", code: "result = minimize_scalar(lambda x: (x - target)**2,\n                          bounds=(lower, upper), method='bounded')\nif not result.success:\n    raise RuntimeError(result.message)" },
      { title: "Compare against a known solution", text: "For a simple quadratic, the exact minimum is known. Use it to validate the numerical setup before applying the method to an unknown case.", code: "assert abs(result.x - target) < 1e-4\nassert abs(result.fun) < 1e-8" }
    ],
    mathematics: "A numerical solver returns an approximation x̂ satisfying an algorithm-specific stopping criterion, not necessarily an exact solution. Tolerances, conditioning, bounds, and the objective's shape affect the error.",
    mistakes: [
      { title: "Ignoring the solver result object", text: "Check success, message, and residual or objective value instead of assuming a function returned a valid solution." },
      { title: "Choosing a routine from its name alone", text: "Different methods require different input assumptions. Read the API documentation for dimensions, smoothness, bounds, and output." },
      { title: "Failing to verify units", text: "Numerical routines operate on numbers, not physical quantities. Keep units consistent across inputs, parameters, and tolerances." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why can a solver report success even when the scientific answer is wrong?", hint: "The algorithm only assesses its numerical objective and stopping conditions." },
      { level: "2 · Apply", prompt: "Solve a nonlinear equation with two initial guesses and compare the residuals and convergence status.", hint: "Check that the returned value actually makes the original equation close to zero." },
      { level: "3 · Extend", prompt: "Compare two appropriate SciPy methods on a scaled problem and explain differences in runtime, result, and assumptions.", hint: "Use the same input and accuracy criterion, and preserve the solver metadata." }
    ]
  },
  help: {
    why: "Documentation is part of scientific reasoning: the API contract determines how parameters, units, defaults, and edge cases affect your result. A minimal experiment can test your interpretation before it enters a larger analysis.",
    worked: [
      { title: "Inspect an API contract", text: "Look up the function signature and documentation, then verify a small example with a known answer.", code: "import inspect\nprint(inspect.signature(np.mean))\nprint(np.mean([1, 3, 5]))  # expected: 3.0" },
      { title: "Reduce a failure to a small example", text: "Keep only the inputs and operations needed to reproduce an error. This reveals whether the issue is in your assumptions or your larger program.", code: "small = np.array([1.0, np.nan, 3.0])\nprint(np.mean(small))\nprint(np.nanmean(small))" }
    ],
    mathematics: "A minimal reproducible example is a reduced model of a failure: remove details while preserving the observation. This is analogous to isolating variables in an experiment.",
    mistakes: [
      { title: "Trusting a search snippet", text: "Search results may describe a different version or omit important caveats. Confirm behavior in the official documentation for your installed version." },
      { title: "Searching without an error context", text: "Include the exact exception, relevant code, input shape, package version, and expected behavior to find useful answers." },
      { title: "Changing several things at once", text: "Multiple simultaneous edits obscure which change fixed or caused the behavior. Change one hypothesis at a time." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What information would you record when an API call behaves differently than expected?", hint: "Include code, input shape and dtype, versions, error text, and expected behavior." },
      { level: "2 · Apply", prompt: "Investigate a function's default handling of NaN values and write a tiny experiment that distinguishes two possible behaviors.", hint: "Use a small input where the candidate behaviors produce different results." },
      { level: "3 · Extend", prompt: "Turn a bug report into a minimal reproducible example and a regression test.", hint: "The test should fail before the fix and pass afterward without depending on external data." }
    ]
  },
  "advanced-python": {
    why: "Iterators separate the production of values from their consumption. A generator can produce a large stream one item at a time, while a context manager guarantees cleanup when control leaves a block.",
    worked: [
      { title: "Process records lazily", text: "A generator expression converts each input row only as it is requested, avoiding a second full-size list.", code: "import statistics\nvalues = (float(row['temperature']) for row in rows if row['temperature'])\nmean = statistics.mean(values)" },
      { title: "Manage a file safely", text: "The with statement ensures the file is closed even if parsing raises an error.", code: "with open('readings.csv', encoding='utf-8') as stream:\n    header = stream.readline()\n    first_record = stream.readline()" }
    ],
    mathematics: "A lazy pipeline composes transformations without materializing every intermediate array. It can reduce auxiliary memory from O(n) to O(1) for a one-pass reduction, though the input itself may still occupy memory.",
    mistakes: [
      { title: "Consuming an iterator twice", text: "Generators are usually exhausted after one pass. Recreate the generator or materialize it if multiple passes are required." },
      { title: "Using laziness when random access is needed", text: "A stream cannot efficiently revisit earlier values. Choose a stored array or table when later steps need indexing." },
      { title: "Hiding behavior in decorators", text: "Decorators can obscure call signatures and control flow. Use them only when the shared behavior is clearer than repeated explicit code." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "When would a generator save memory compared with a list comprehension?", hint: "Consider whether all transformed values need to exist at the same time." },
      { level: "2 · Apply", prompt: "Read a large text file line by line, parse valid numeric values, and calculate a running mean without loading all values.", hint: "Track count and sum as each value arrives; define a policy for malformed rows." },
      { level: "3 · Extend", prompt: "Build a lazy pipeline that filters and transforms records, then verify it closes its input file after an error.", hint: "Use a context manager and test both normal completion and exception paths." }
    ]
  },
  "advanced-numpy": {
    why: "NumPy arrays describe data through a buffer, shape, dtype, and strides. Vectorization expresses whole-array operations, while views can share the original buffer; these details affect both speed and mutation safety.",
    worked: [
      { title: "Vectorize a transformation", text: "Apply one arithmetic expression to the full array rather than executing a Python loop for every element.", code: "signal = np.asarray(signal, dtype=float)\ncentered = signal - signal.mean()\nscaled = centered / signal.std()" },
      { title: "Check whether a slice shares memory", text: "Basic slicing commonly returns a view. Copy explicitly before in-place changes when the source must remain unchanged.", code: "window = signal[10:20]\nprint(np.shares_memory(window, signal))\nindependent = window.copy()" }
    ],
    mathematics: "A strided array element at index i₀,…,iₖ is addressed by base + Σⱼ iⱼ·strideⱼ. A view changes shape or strides without copying the underlying values; a copy allocates new storage.",
    mistakes: [
      { title: "Assuming reshape always copies", text: "Whether reshape can return a view depends on layout and strides. Use np.shares_memory when aliasing matters." },
      { title: "Creating huge broadcast intermediates", text: "Broadcasting avoids copying the repeated input but an output expression may still allocate a large array. Process chunks when memory is limited." },
      { title: "Optimizing before measuring", text: "Compact array tricks can reduce clarity without improving a real bottleneck. Benchmark realistic inputs and verify results." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What must be true for two arrays to share memory even if their shapes differ?", hint: "A view can use the same underlying buffer with a different shape or stride pattern." },
      { level: "2 · Apply", prompt: "Compute row-wise means and standard deviations for a large array without a Python loop, preserving the input.", hint: "Reduce across axis 1 with keepdims where needed; avoid in-place mutation." },
      { level: "3 · Extend", prompt: "Compare a full-array computation with a chunked version for peak memory and numerical agreement.", hint: "Use realistic data sizes, time repeated runs, and state the accumulator precision." }
    ]
  },
  debugging: {
    why: "Debugging is hypothesis testing. A failing example is evidence; reducing it preserves the evidence while removing distractions, and a regression test makes the discovered behavior repeatable.",
    worked: [
      { title: "Read a traceback from the failure outward", text: "Find the exception type and source line first. Inspect the values immediately before that line rather than guessing from the first frame.", code: "print(type(values), getattr(values, 'shape', None))\nprint(values[:5])\nresult = np.mean(values)" },
      { title: "Turn the failure into a test", text: "Once the cause is understood, keep a small test that captures the edge case and expected behavior.", code: "def test_empty_summary():\n    with pytest.raises(ValueError):\n        summarize([])" }
    ],
    mathematics: "A debugging hypothesis predicts an observable difference. Changing one factor at a time and comparing outputs is the computational analogue of a controlled experiment.",
    mistakes: [
      { title: "Editing before reproducing", text: "Without a reliable reproduction, a change may only hide the symptom. First capture inputs and the exact failure." },
      { title: "Suppressing an exception", text: "Catching and ignoring errors can turn a clear failure into corrupted output. Handle only expected exceptions and report them explicitly." },
      { title: "Testing only the successful example", text: "Boundary cases such as empty, singleton, missing, or non-finite data often expose the real bug." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "A function fails only when input has one row. What shape and indexing assumptions would you inspect first?", hint: "Check whether a parser or reduction removed a singleton dimension." },
      { level: "2 · Apply", prompt: "Reproduce a divide-by-zero result with the smallest array, fix the root cause, and add tests for zero and nonzero rows.", hint: "Inspect the denominator and define the intended zero-input policy." },
      { level: "3 · Extend", prompt: "Diagnose a numerical result that changes with input order and create a test that reveals the instability.", hint: "Consider summation error, stateful code, and hidden mutation as competing explanations." }
    ]
  },
  optimizing: {
    why: "Performance is a property of a measured workload. Profiling identifies where time is spent; algorithmic complexity and memory traffic often matter more than making an individual line syntactically shorter.",
    worked: [
      { title: "Measure a representative workload", text: "Time repeated executions on data similar to the real task, excluding one-time setup when it is not part of the workload.", code: "from timeit import timeit\nseconds = timeit(lambda: analyze(data), number=20) / 20\nprint(f'{seconds:.4f} s per run')" },
      { title: "Replace a Python-level loop carefully", text: "If profiling shows elementwise arithmetic dominates, express the same operation as a NumPy array expression and compare outputs.", code: "loop_result = [value * scale for value in values]\narray_result = np.asarray(values) * scale\nassert np.allclose(loop_result, array_result)" }
    ],
    mathematics: "An O(n²) algorithm can become slower than an O(n log n) algorithm as n grows, even if its constant factor is smaller for tiny inputs. Measure across input sizes to distinguish scaling from startup overhead.",
    mistakes: [
      { title: "Timing one noisy run", text: "Operating-system scheduling, caches, and warm-up affect a single timing. Repeat measurements and report a robust summary." },
      { title: "Making code faster but changing its answer", text: "Every optimization needs correctness checks, especially around dtype, overflow, ordering, and floating-point reduction." },
      { title: "Optimizing a non-bottleneck", text: "A micro-optimization in a rarely called function barely affects total runtime. Profile the complete workflow first." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why can an algorithm with a lower constant factor lose to one with better asymptotic complexity on large data?", hint: "Compare how each runtime grows as n increases." },
      { level: "2 · Apply", prompt: "Profile an analysis, identify its slowest operation, and optimize that operation while retaining correctness tests.", hint: "Keep input size, environment, and number of repeats constant between measurements." },
      { level: "3 · Extend", prompt: "Compare loop, vectorized, and chunked implementations over increasing dataset sizes; report time and memory.", hint: "Include setup cost and numerical tolerance in the interpretation." }
    ]
  },
  sparse: {
    why: "A sparse matrix stores only its nonzero values and their locations. This can reduce memory and computation when zeros are structural, but sparse formats trade off construction, indexing, and arithmetic costs.",
    worked: [
      { title: "Represent a sparse measurement network", text: "Construct a CSR matrix from a dense example, then use a matrix-vector product without expanding it back to dense form.", code: "from scipy.sparse import csr_matrix\nA = csr_matrix([[1., 0., 0.], [0., 2., 0.], [3., 0., 4.]])\ny = A @ np.array([1., 2., 3.])" },
      { title: "Inspect storage rather than assume savings", text: "Compare stored nonzeros with the full matrix size. Sparse formats have overhead and may not help for dense data.", code: "print(A.shape, A.nnz)\ndensity = A.nnz / (A.shape[0] * A.shape[1])" }
    ],
    mathematics: "A dense m×n matrix stores mn entries. A coordinate-style sparse representation stores approximately z values and their indices, where z is the number of nonzeros; sparse storage helps when z is much smaller than mn.",
    mistakes: [
      { title: "Converting a large sparse matrix to dense", text: "toarray allocates storage for every element and can exhaust memory. Convert only after checking the resulting dimensions." },
      { title: "Choosing a format without regard to operations", text: "CSR suits row access and matrix-vector products; other formats may be better for incremental construction or column access." },
      { title: "Assuming every zero is structural", text: "A measured value near zero is not necessarily a missing or absent relationship. Preserve the scientific meaning when sparsifying." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "For a 10,000 by 10,000 matrix with 0.1% nonzeros, why might a sparse representation save memory?", hint: "Compare the number of stored values and index overhead with 100 million dense entries." },
      { level: "2 · Apply", prompt: "Build a sparse matrix from triplets, multiply it by a vector, and verify against a small dense reference.", hint: "Keep the dense reference small and compare with a numerical tolerance." },
      { level: "3 · Extend", prompt: "Benchmark CSR and CSC for the row- and column-oriented operations your application actually performs.", hint: "Measure conversion cost separately from repeated operations." }
    ]
  },
  images: {
    why: "A digital image is a sampled spatial field. Its array axes encode position and possibly color channels; dtype and intensity range determine how numerical operations and display interpret the pixels.",
    worked: [
      { title: "Inspect an image before transforming it", text: "Check shape, dtype, and intensity range to determine whether the image is grayscale, color, integer-valued, or normalized.", code: "image = io.imread(path)\nprint(image.shape, image.dtype, image.min(), image.max())" },
      { title: "Apply a neighborhood filter", text: "A Gaussian filter replaces each pixel with a weighted local average, reducing high-frequency variation while softening edges.", code: "gray = color.rgb2gray(image) if image.ndim == 3 else image\nsmooth = ndi.gaussian_filter(gray, sigma=1.2)" }
    ],
    mathematics: "A Gaussian blur computes a weighted local sum Iσ(x,y)=ΣᵤΣᵥ Gσ(u,v)I(x−u,y−v), where weights Gσ sum to one. Increasing σ suppresses finer spatial variation but also removes detail.",
    mistakes: [
      { title: "Confusing row and column axes", text: "Image coordinates are commonly indexed as image[row, column], not x then y. A transposed interpretation rotates or distorts measurements." },
      { title: "Ignoring intensity scale", text: "An integer image in [0,255] and a float image in [0,1] are not interchangeable for every algorithm. Convert and rescale deliberately." },
      { title: "Filtering across color channels", text: "A generic spatial filter may treat the channel axis as a spatial dimension. Filter channels appropriately or convert to a suitable color space." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What do the three dimensions of an RGB image array typically represent?", hint: "Two dimensions are spatial; the final dimension holds color channels." },
      { level: "2 · Apply", prompt: "Load an image, convert it to grayscale, smooth it, and compare before and after with a consistent display range.", hint: "Inspect dtype and range first, then label or annotate the display." },
      { level: "3 · Extend", prompt: "Measure the area of thresholded objects and test how the result changes with threshold and smoothing scale.", hint: "State pixel spacing and whether the reported area is in pixels or physical units." }
    ]
  },
  "c-interface": {
    why: "Calling compiled C code from Python can improve performance or reuse a native library, but both sides must agree on data types, memory layout, and ownership. A mismatch at this boundary can produce incorrect values or unsafe memory access.",
    worked: [
      { title: "Describe an array buffer explicitly", text: "Before passing a NumPy array to a native routine, ensure its dtype and contiguity match the function's documented contract.", code: "array = np.ascontiguousarray(array, dtype=np.float64)\nassert array.flags['C_CONTIGUOUS']\nassert array.dtype == np.float64" },
      { title: "Keep the Python owner alive", text: "A pointer is only valid while its underlying buffer remains allocated. Keep a strong reference to the array for the entire native call.", code: "buffer = np.ascontiguousarray(values, dtype=np.float64)\n# Pass buffer and its length through a maintained binding.\nresult = native_sum(buffer, buffer.size)" }
    ],
    mathematics: "A row-major 2D array element Aᵢⱼ is laid out at offset i·n_columns + j. A column-major array uses j·n_rows + i. Interpreting one layout as the other changes the mapping from memory to matrix entries.",
    mistakes: [
      { title: "Assuming every NumPy array is contiguous", text: "Slices can have non-unit or negative strides. Make a deliberate contiguous copy when the native API requires one." },
      { title: "Passing the wrong scalar type", text: "C integer width and floating-point types must match the binding declaration. Validate dtype and range before conversion." },
      { title: "Hand-writing unsafe bindings prematurely", text: "Manual pointer interfaces require careful lifetime and error handling. Prefer maintained binding tools and test small inputs before large workloads." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why can passing a transposed NumPy array to a C routine that assumes row-major storage give wrong results?", hint: "The array may have strides and a layout different from what the routine assumes." },
      { level: "2 · Apply", prompt: "Prepare a sliced array for a documented native function requiring contiguous float64 data, then validate the converted values.", hint: "Check dtype, flags, shape, and lifetime before making the call." },
      { level: "3 · Extend", prompt: "Benchmark a native routine against a NumPy equivalent only after accounting for conversion and call overhead.", hint: "For small arrays, boundary overhead may exceed the computation itself." }
    ]
  },
  statistics: {
    why: "Descriptive statistics summarize observed data; inferential statistics quantify uncertainty about a broader process. The data-generating and sampling assumptions determine what conclusions a statistic can support.",
    worked: [
      { title: "Compare mean and median", text: "The mean responds strongly to extreme values, while the median is the central ordered observation and is more robust to a few outliers.", code: "mean = np.mean(values)\nmedian = np.median(values)\nspread = np.std(values, ddof=1)" },
      { title: "Visualize the sample distribution", text: "A histogram or box plot shows features that a single summary cannot, such as skew, gaps, or extreme readings.", code: "fig, ax = plt.subplots()\nax.hist(values, bins='auto')\nax.set(xlabel='Measurement (unit)', ylabel='Count')" }
    ],
    mathematics: "The sample variance s² = Σ(xᵢ−x̄)²/(n−1) estimates population variance when observations are independent and identically distributed. The denominator n−1 corrects the expected downward bias from estimating the mean.",
    mistakes: [
      { title: "Using the mean for a strongly skewed distribution without inspection", text: "A few extreme values can dominate the mean. Plot the data and consider robust summaries when scientifically appropriate." },
      { title: "Treating standard deviation as standard error", text: "Standard deviation describes variation among observations; standard error describes uncertainty in an estimated statistic." },
      { title: "Ignoring how data were sampled", text: "Convenience samples, repeated measures, and dependence between observations can invalidate standard textbook calculations." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "A data set has one very large outlier. Which is more resistant, the mean or median, and why?", hint: "Think about how each summary uses the magnitude of every observation." },
      { level: "2 · Apply", prompt: "Summarize a sensor sample with count, mean, median, sample standard deviation, and a distribution plot.", hint: "State the units and whether repeated readings are independent." },
      { level: "3 · Extend", prompt: "Compare a robust estimate and the mean under increasing contamination by extreme values.", hint: "Simulate data with a known center and explain which target each estimator estimates." }
    ]
  },
  sympy: {
    why: "Symbolic algebra manipulates exact expressions and preserves relationships that floating-point evaluation approximates. Exact forms are useful for derivation, but a symbolic expression still needs domain and interpretation checks.",
    worked: [
      { title: "Differentiate and integrate exactly", text: "Create symbols, build an expression, and ask SymPy to compute derivative and antiderivative.", code: "x = sp.symbols('x')\nf = x**2 * sp.exp(-x)\nderivative = sp.diff(f, x)\nantiderivative = sp.integrate(f, x)" },
      { title: "Check a definite integral numerically", text: "Evaluate a symbolic result at a high precision and compare it with numerical quadrature as an independent check.", code: "exact = sp.integrate(x**2, (x, 0, 2))\nvalue = sp.N(exact, 30)\n# exact is Rational(8, 3)" }
    ],
    mathematics: "Symbolic integration seeks F such that F′(x)=f(x); a definite integral is F(b)−F(a) when the conditions of the fundamental theorem of calculus apply. Algebraic simplification does not by itself establish the domain where an identity is valid.",
    mistakes: [
      { title: "Creating floating-point constants too early", text: "Using 0.5 may introduce an approximate Float. Use Rational(1, 2) or exact integers when exact algebra matters." },
      { title: "Ignoring assumptions and domains", text: "Expressions involving logarithms, roots, or division may have restricted domains. State assumptions and inspect singular points." },
      { title: "Assuming every integral has a closed form", text: "SymPy may return an unevaluated Integral. Numerical methods or special functions may be the appropriate representation." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why is SymPy's Rational(1, 3) preferable to 1/3 when exact symbolic results are required?", hint: "Python evaluates the division before SymPy sees the value." },
      { level: "2 · Apply", prompt: "Differentiate a polynomial-exponential expression, integrate it over a finite interval, and verify the derivative symbolically.", hint: "Use diff, integrate, and simplify the difference from the original expression." },
      { level: "3 · Extend", prompt: "Find a parameter-dependent integral, identify its domain restrictions, and numerically test representative allowed values.", hint: "Check both endpoint behavior and any parameter values that create singularities." }
    ]
  },
  "scikit-image": {
    why: "Image analysis is a sequence of assumptions: intensity calibration, denoising, segmentation, and measurement. Each stage can affect object boundaries, so visualizing intermediate results is part of validating the method.",
    worked: [
      { title: "Segment bright objects", text: "Estimate a threshold from image intensities, create a Boolean mask, and label connected components.", code: "threshold = filters.threshold_otsu(image)\nmask = image > threshold\nlabels = measure.label(mask)" },
      { title: "Measure labeled regions", text: "Extract region properties such as area and centroid, then inspect the labels overlaid on the original image.", code: "regions = measure.regionprops_table(labels, properties=('label', 'area', 'centroid'))\nax.imshow(color.label2rgb(labels, image=image))" }
    ],
    mathematics: "Otsu thresholding selects a cutoff that maximizes between-class variance, separating two intensity groups. It assumes the histogram contains meaningful foreground and background classes; it can fail when illumination varies spatially.",
    mistakes: [
      { title: "Applying a threshold without checking the histogram", text: "A global threshold can fail under uneven illumination or overlapping intensity distributions. Inspect both histogram and mask." },
      { title: "Treating pixel count as physical area", text: "Convert pixel area using calibrated pixel spacing, and account for anisotropic spacing when pixels are not square." },
      { title: "Comparing label numbers across runs", text: "Connected-component labels are arbitrary identifiers. Compare region properties or overlap, not label ID alone." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What does connected-component labeling add after a Boolean segmentation mask is created?", hint: "It assigns a distinct integer identifier to each connected foreground region." },
      { level: "2 · Apply", prompt: "Segment objects, remove noise smaller than a chosen area, and report object count and physical area.", hint: "Use pixel spacing in the area conversion and visualize the filtered labels." },
      { level: "3 · Extend", prompt: "Compare global and adaptive thresholding under a simulated illumination gradient; quantify segmentation changes.", hint: "Use a known synthetic mask as ground truth and report an overlap metric." }
    ]
  },
  "scikit-learn": {
    why: "Machine learning estimates patterns from examples, then must be evaluated on data not used to fit or choose the model. Pipelines ensure learned preprocessing is fitted only on training data, preventing information from the test set leaking into the model.",
    worked: [
      { title: "Split before fitting preprocessing", text: "Create a train/test split, then fit scaling and the classifier together in a pipeline using training data only.", code: "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=7, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)" },
      { title: "Evaluate with a task-appropriate metric", text: "Accuracy can hide poor minority-class performance. Inspect per-class metrics when class imbalance or error costs matter.", code: "predicted = model.predict(X_test)\nprint(classification_report(y_test, predicted))" }
    ],
    mathematics: "For a confusion matrix, precision = TP/(TP+FP) and recall = TP/(TP+FN). Their balance depends on the decision threshold and class proportions; the metric should reflect the cost of each error.",
    mistakes: [
      { title: "Preprocessing before the split", text: "Scaling or feature selection using all data leaks test-set information. Put learned transformations inside a pipeline fitted on training folds." },
      { title: "Tuning on the test set", text: "Repeatedly selecting models by test performance turns the test set into training information. Use cross-validation for selection and reserve a final test." },
      { title: "Reporting accuracy alone", text: "Accuracy can be high for an imbalanced data set even when a model misses the rare class. Report metrics tied to the task." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why must a scaler be fitted on training data only?", hint: "Its mean and variance reveal information about the distribution of held-out test values." },
      { level: "2 · Apply", prompt: "Train a pipeline with a stratified split and compare precision, recall, and confusion matrix against a baseline.", hint: "Set a random seed for repeatability and keep the test set untouched during model choice." },
      { level: "3 · Extend", prompt: "Choose an operating threshold based on asymmetric false-positive and false-negative costs, then validate it without test leakage.", hint: "Use validation predictions to select the threshold and evaluate once on the final test set." }
    ]
  },
  "matlab-bridge": {
    why: "Moving MATLAB code to NumPy is not just syntax translation. Index origins, slice endpoints, matrix multiplication, elementwise operations, and array shape conventions can change a result while leaving code executable.",
    worked: [
      { title: "Translate indexing deliberately", text: "MATLAB indices start at one and often include the ending slice index; Python starts at zero and excludes the stop index.", code: "# MATLAB: x(2:5)\n# NumPy: x[1:5]\nselected = values[1:5]" },
      { title: "Choose the intended multiplication", text: "Use @ for matrix multiplication and * for elementwise multiplication, matching the mathematical operation rather than the old symbol.", code: "product = A @ B\nsquared_elements = A * A\nsolution = np.linalg.solve(A, b)" }
    ],
    mathematics: "For matrices A∈ℝᵐˣⁿ and B∈ℝⁿˣᵖ, the matrix product AB has shape m×p and entries (AB)ᵢⱼ=ΣₖAᵢₖBₖⱼ. Elementwise multiplication instead requires compatible element shapes.",
    mistakes: [
      { title: "Off-by-one slice translation", text: "A direct copy of MATLAB start/stop indices selects different elements in Python. Translate and test the exact intended indices." },
      { title: "Using an explicit inverse to solve a system", text: "Computing inv(A) @ b is typically less stable and slower. Use np.linalg.solve(A, b) for a square nonsingular system." },
      { title: "Assuming row and column vectors are interchangeable", text: "NumPy shape (n,) is one-dimensional and differs from (n,1) or (1,n). Check shapes at API boundaries." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Translate MATLAB x(3:6) to NumPy and explain why the stop index changes.", hint: "Convert the one-based first index and remember Python slices exclude their stop." },
      { level: "2 · Apply", prompt: "Translate a MATLAB least-squares solve to NumPy, checking dimensions and comparing residual norms.", hint: "Use np.linalg.lstsq or solve as appropriate; do not form an explicit inverse." },
      { level: "3 · Extend", prompt: "Port a short script containing indexing, matrix products, elementwise operations, and plotting; verify each intermediate shape.", hint: "Build a small hand-computable test case before using the full data." }
    ]
  },
  "plotting-workflows": {
    why: "A multi-panel figure lets readers compare related analyses while keeping each measurement's meaning clear. Shared scales support fair comparison; independent labels and consistent encodings prevent panels from becoming ambiguous.",
    worked: [
      { title: "Compose aligned panels", text: "Use explicit axes and share the time axis when plotting a signal and its residuals.", code: "fig, (ax_signal, ax_resid) = plt.subplots(2, 1, sharex=True)\nax_signal.plot(time, signal)\nax_resid.plot(time, residual)\nax_resid.axhline(0, color='black', linewidth=1)" },
      { title: "Finish the figure for reuse", text: "Label each quantity, add units, adjust spacing, and save through the Figure object.", code: "ax_signal.set_ylabel('Signal (V)')\nax_resid.set(xlabel='Time (s)', ylabel='Residual (V)')\nfig.tight_layout()\nfig.savefig('diagnostics.svg')" }
    ],
    mathematics: "Comparisons are visually valid only when encodings are comparable. If two panels share a variable and the same axis scale, equal distances correspond to equal changes; independent rescaling can obscure magnitude differences.",
    mistakes: [
      { title: "Using inconsistent color meanings", text: "Keep the same category mapped to the same color across panels, and do not rely on color alone to convey essential information." },
      { title: "Sharing axes when units differ", text: "Shared scales are useful only for the same quantity and units. Do not align unrelated measurements as if their numerical magnitudes were comparable." },
      { title: "Saving the wrong active figure", text: "Save using the intended fig object, especially when creating several figures in a notebook or script." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "When does sharex improve interpretation, and when would sharing an axis be misleading?", hint: "Compare the physical quantity and units shown on each panel." },
      { level: "2 · Apply", prompt: "Build a three-panel figure for raw data, fitted model, and residuals with aligned time axes and clear units.", hint: "Use one color convention and give each panel a meaningful title or label." },
      { level: "3 · Extend", prompt: "Export the same figure to a raster and vector format and check clipping, text size, and accessibility.", hint: "Inspect at final viewing size and ensure the figure remains understandable in grayscale." }
    ]
  },
  systems: {
    why: "A dynamical model tracks a state whose rate depends on the current state and parameters. Rewriting higher-order equations as a first-order vector system lets a general ODE solver evolve all state variables together.",
    worked: [
      { title: "Convert a damped oscillator to state form", text: "For m x″ + c x′ + kx = 0, use position and velocity as the state. The first derivative is velocity; the second follows from force balance.", code: "def rhs(t, state):\n    position, velocity = state\n    acceleration = -(c / mass) * velocity - (k / mass) * position\n    return [velocity, acceleration]" },
      { title: "Simulate and inspect energy", text: "Integrate the state and compute kinetic plus spring potential energy. Damping should make mechanical energy decrease.", code: "sol = solve_ivp(rhs, (times[0], times[-1]), [x0, v0], t_eval=times)\nenergy = 0.5 * mass * sol.y[1]**2 + 0.5 * k * sol.y[0]**2" }
    ],
    mathematics: "For an undamped oscillator, ωₙ=√(k/m) and E=½mv²+½kx² is conserved. With viscous damping c>0, dE/dt=−cv²≤0, providing a physical invariant for checking a numerical simulation.",
    mistakes: [
      { title: "Using inconsistent units", text: "Mass, stiffness, damping, time, and state units must form a dimensionally consistent acceleration. Convert before simulation." },
      { title: "Mixing state order", text: "The derivative vector must match the state-vector order exactly. Document whether it is [position, velocity] or another convention." },
      { title: "Trusting a plausible plot", text: "A smooth trajectory can still be numerically wrong. Check solver success, refine tolerances, and verify energy behavior or an analytic limiting case." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "For mass m and spring constant k, how does increasing m affect the natural frequency?", hint: "Use ωₙ=√(k/m)." },
      { level: "2 · Apply", prompt: "Simulate an underdamped oscillator and plot position, velocity, and mechanical energy with units.", hint: "Check that energy decreases when damping is positive." },
      { level: "3 · Extend", prompt: "Compare solver tolerances and time-step output density, then quantify error against an analytic undamped solution.", hint: "Separate output sampling resolution from the adaptive solver's internal error control." }
    ]
  },
  reproducible: {
    why: "A reproducible result requires enough information to rerun the same analysis: exact inputs, transformations, parameters, randomness, software environment, and validation checks. Recording only the final plot omits much of the evidence.",
    worked: [
      { title: "Use a local random generator", text: "A generator keeps random state explicit and avoids changing or depending on global random state.", code: "rng = np.random.default_rng(seed=2026)\nnoise = rng.normal(loc=0.0, scale=sigma, size=len(time))" },
      { title: "Record analysis settings with results", text: "Save key parameters and input provenance beside derived outputs so a later run can explain how they were produced.", code: "metadata = {'seed': 2026, 'sample_rate_hz': sample_rate,\n            'input_file': input_path, 'model': 'linear'}\nwith open('analysis_metadata.json', 'w', encoding='utf-8') as stream:\n    json.dump(metadata, stream, indent=2)" }
    ],
    mathematics: "Reproducibility aims for the same output under the same inputs and defined computational conditions. For randomized algorithms, the seed initializes a pseudorandom sequence; it does not remove sampling uncertainty or guarantee identical results across every library and hardware version.",
    mistakes: [
      { title: "Using global randomness implicitly", text: "A hidden global random state can make results depend on which cells or functions ran earlier. Pass a local generator explicitly." },
      { title: "Recording a seed but not the input", text: "A seed cannot reconstruct an external dataset. Record file identity, source, version, and any preprocessing steps." },
      { title: "Confusing repeatability with validity", text: "A reproducible analysis can consistently produce a biased or incorrect result. Keep scientific validation and reproducibility checks separate." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "What information besides a random seed is needed to reproduce a reported analysis?", hint: "Consider data identity, code, package versions, parameters, and execution steps." },
      { level: "2 · Apply", prompt: "Package a small analysis with an explicit generator, input validation, saved metadata, and tests for a scientific invariant.", hint: "Run it twice from a clean process and compare outputs." },
      { level: "3 · Extend", prompt: "Create a reproducibility checklist and test whether a colleague can recreate a figure from raw data using only that checklist.", hint: "Include environment setup, data provenance, commands, and expected checksums or numerical tolerances." }
    ]
  },
  "capstone-workflow": {
    why: "An experimental analysis is a sequence of decisions, not a single fit: validate the raw observations, preserve paired measurements, choose a model, quantify uncertainty, inspect residuals, and report limitations. Each stage should leave evidence that can be checked.",
    worked: [
      { title: "Clean paired observations", text: "Convert both columns together and retain only rows with finite time and temperature. Dropping values independently would pair measurements from different observations.", code: "pairs = np.column_stack([time_values, temperature_values])\nvalid = np.isfinite(pairs).all(axis=1)\ntime_clean, temp_clean = pairs[valid].T" },
      { title: "Fit and quantify slope uncertainty", text: "Fit an intercept and slope, calculate residual-based standard error, and use a t critical value with n−2 degrees of freedom.", code: "design = np.column_stack([np.ones_like(time_clean), time_clean])\nintercept, slope = np.linalg.lstsq(design, temp_clean, rcond=None)[0]\nresidual = temp_clean - design @ [intercept, slope]" },
      { title: "Report evidence and limits", text: "Plot observations, the fitted line, and an uncertainty band; report valid n, units, interval, residual checks, and what the model cannot establish.", code: "report = {'n': len(time_clean), 'slope_c_per_min': float(slope),\n          'slope_ci_95': [float(lo), float(hi)],\n          'limitations': 'Linear trend over the observed interval only'}" }
    ],
    mathematics: "For yᵢ=β₀+β₁xᵢ+εᵢ, the slope standard error is s/√Σ(xᵢ−x̄)², where s²=SSE/(n−2). A t interval β̂₁±t*SE quantifies model-based uncertainty; it does not account automatically for sensor calibration error, dependence, or model misspecification.",
    mistakes: [
      { title: "Dropping unpaired values", text: "Filter rows using a joint finite mask. Separate masks can mismatch times and temperatures and fabricate a trend." },
      { title: "Ignoring residual structure", text: "A slope interval assumes a suitable model. Curvature or time-correlated residuals indicate the straight-line uncertainty may be misleading." },
      { title: "Claiming causality from a trend", text: "Observational warming over time does not establish why the temperature changed. Describe the association and plausible limitations." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why does a simple linear slope interval use n−2 residual degrees of freedom?", hint: "Two fitted parameters are estimated from the same n observations." },
      { level: "2 · Apply", prompt: "Complete the CSV-to-report workflow for the supplied experiment, including paired cleaning, fit, interval, residual plot, and cautious conclusion.", hint: "Use the coding exercise's required output shape and test the report against all requirements." },
      { level: "3 · Extend", prompt: "Add a second sensor or repeated runs, compare trends, and explain how dependence and calibration uncertainty affect the interval.", hint: "Do not treat repeated time points as independent experiments without justification." }
    ]
  },
  "symbolic-calculus": {
    why: "Symbolic calculus derives exact relationships, while numerical calculus evaluates approximations for concrete values. Using both lets you derive a formula and then test that implementation or interpretation independently.",
    worked: [
      { title: "Evaluate an exact definite integral", text: "Keep endpoints and coefficients exact so the result remains a rational expression.", code: "x = sp.symbols('x', real=True)\nexact = sp.integrate(x**2 + 1, (x, 0, 2))\n# exact = 14/3" },
      { title: "Check a limiting value", text: "A limit can resolve an expression whose direct substitution is undefined. Check assumptions before treating a symbolic result as universally valid.", code: "limit_value = sp.limit((sp.sin(x) / x), x, 0)\n# limit_value = 1" }
    ],
    mathematics: "The definite integral accumulates signed area, and a limit describes behavior as the input approaches a point. Expressions like sin(x)/x are undefined at x=0 but have a finite limiting value of 1.",
    mistakes: [
      { title: "Substituting before taking a limit", text: "Direct substitution into an indeterminate form such as 0/0 does not determine the limiting value." },
      { title: "Dropping integration constants", text: "An indefinite integral represents a family F(x)+C. Definite integrals avoid the arbitrary constant by evaluating endpoint differences." },
      { title: "Assuming symbolic and numeric methods are interchangeable", text: "Symbolic expressions may be unavailable or unwieldy; numerical methods need error control and domain checks." }
    ],
    practice: [
      { level: "1 · Understand", prompt: "Why is sin(x)/x undefined at zero even though its limit there exists?", hint: "Evaluate numerator and denominator separately at zero, then consider nearby values." },
      { level: "2 · Apply", prompt: "Find an exact antiderivative and definite integral, then verify the derivative and compare with numerical quadrature.", hint: "Retain exact rationals and evaluate the numeric comparison at adequate precision." },
      { level: "3 · Extend", prompt: "Analyze a parameterized limit, state the parameter conditions, and test values near a boundary numerically.", hint: "Use symbolic assumptions and avoid using floating-point experiments as proof." }
    ]
  }
};

function createVisual(kind, title, description, caption, control, min, max, step, value, details) {
  return { kind, title, description, caption, control, min, max, step, value, ...details };
}

const supplementaryVisualizations = {
  ecosystem: createVisual("flow", "A scientific analysis is a chain of tools", "Follow one measurement from the question to a result, and see where each tool fits.", "Each stage has a distinct job; keep the data meaning and units intact as they move between tools.", "Workflow stage", 0, 3, 1, 0, { steps: [["Question", "Define what you want to measure and compare."], ["Load", "Read raw values and check their units and shape."], ["Analyze", "Use NumPy, pandas, or SciPy for the calculation."], ["Communicate", "Use Matplotlib and text to report the evidence."]] }),
  python: createVisual("references", "Names point to objects", "Toggle between an alias and a copy to see why mutating a list can affect more than one variable name.", "Assignment binds a name; copying creates separate mutable storage.", "Make an independent copy", 0, 1, 1, 0, {}),
  "python-workflow": createVisual("flow", "From project setup to a repeatable run", "Explore the steps that keep a Python project isolated and reproducible.", "The same interpreter and dependency set should be used for installation and execution.", "Workflow stage", 0, 3, 1, 0, { steps: [["Project", "Create a project folder and define its entry point."], ["Environment", "Create and activate a local virtual environment."], ["Packages", "Install and record the libraries this project needs."], ["Run", "Execute the script from a clean, documented command."]] }),
  "python-control": createVisual("threshold", "A threshold partitions measurements", "Move the threshold and watch readings switch between the two categories.", "Every value should be counted once; decide explicitly which side receives equality.", "Threshold", 1, 9, 0.5, 5, {}),
  "python-functions": createVisual("flow", "A function is a testable contract", "Step through the path from caller input to a validated, reusable result.", "Keep validation and calculation explicit; return a value so callers can reuse it.", "Function stage", 0, 3, 1, 0, { steps: [["Inputs", "Receive values and documented arguments."], ["Validate", "Check types, shape, and permitted values."], ["Compute", "Apply the rule to the validated input."], ["Return", "Give a result or raise a clear error."]] }),
  numpy: createVisual("matrix", "Array shape controls the reduction", "Choose an axis to see which direction is combined and what shape remains.", "For a 4 × 5 array, axis 0 reduces rows and leaves 5 column summaries; axis 1 leaves 4 row summaries.", "Reduction axis", 0, 1, 1, 0, {}),
  matplotlib: createVisual("series", "A plot connects data to visual marks", "Change the number of samples to compare a connected line with the measured points.", "A line suggests ordered, continuous x values; use points alone for unordered observations.", "Points", 4, 24, 2, 8, {}),
  scipy: createVisual("quadratic", "A numerical solver searches an objective", "Move the minimum of a quadratic and see how the objective's best point changes.", "A solver's success flag describes numerical convergence; independently check the objective and physical constraints.", "True minimum", -2, 2, 0.1, 0.5, {}),
  help: createVisual("flow", "Turn a question into a verified answer", "Explore a reliable path from uncertainty to a small test that confirms your interpretation.", "Check the installed library version and reproduce behavior with a small, known input.", "Investigation stage", 0, 3, 1, 0, { steps: [["Question", "State the expected and observed behavior."], ["Docs", "Check the official API and version-specific notes."], ["Experiment", "Try the smallest input that distinguishes possibilities."], ["Test", "Keep a regression test for the verified behavior."]] }),
  "advanced-python": createVisual("flow", "A lazy pipeline produces values on demand", "Advance a record through a generator pipeline without building every intermediate list.", "Lazy iteration can reduce temporary memory, but a generator is normally consumed only once.", "Pipeline stage", 0, 3, 1, 0, { steps: [["Source", "Read one record from the input."], ["Filter", "Skip records that do not meet the rule."], ["Transform", "Convert the selected value."], ["Consume", "Aggregate or write the value once."]] }),
  "advanced-numpy": createVisual("matrix", "Views reuse array memory", "Select an axis and inspect how a reduction changes the shape without necessarily copying the input.", "A basic slice can be a view into shared memory; copy before mutation when independence matters.", "Reduction axis", 0, 1, 1, 0, {}),
  debugging: createVisual("flow", "Debugging narrows uncertainty", "Step through a disciplined investigation instead of changing code based on a guess.", "A regression test preserves the discovered behavior and guards against the same bug returning.", "Debugging stage", 0, 3, 1, 0, { steps: [["Reproduce", "Capture the exact failing input and error."], ["Inspect", "Check values and assumptions at the failure."], ["Fix", "Change the smallest root cause, not just the symptom."], ["Regress", "Add a focused test and run related checks."]] }),
  optimizing: createVisual("growth", "Algorithm growth eventually dominates", "Increase input size and compare how linear, n log n, and quadratic work grow.", "The curves are normalized for visibility; actual runtime also depends on constants, hardware, and implementation.", "Input size n", 10, 100, 10, 30, {}),
  sparse: createVisual("sparse", "Sparse storage records nonzero entries", "Increase matrix density and compare the number of stored values with a fully dense matrix.", "Sparse formats save memory when zeros are structural and sufficiently numerous; indices also have storage cost.", "Nonzero density", 5, 80, 5, 20, {}),
  images: createVisual("image", "An image is a spatial array", "Adjust the intensity threshold and see which pixels are classified as foreground.", "Check the image dtype and intensity range before thresholding; a mask is not the image itself.", "Foreground threshold", 0.15, 0.85, 0.05, 0.5, {}),
  optimization: createVisual("quadratic", "Changing a parameter changes the optimum", "Move the center of the objective and follow its minimum along the horizontal axis.", "The displayed quadratic is convex with one global minimum; general objectives may have local minima or constraints.", "Objective center", -2, 2, 0.1, 0, {}),
  "c-interface": createVisual("layout", "A native routine reads memory in an order", "Toggle row-major and column-major order to see how flat memory maps back to a matrix.", "A C interface must agree on dtype, strides, layout, and buffer lifetime.", "Column-major order", 0, 1, 1, 0, {}),
  statistics: createVisual("distribution", "Sampling variability: larger samples give more precise means", "Change sample size and see the illustrative 95% interval for a sample mean contract.", "This model assumes independent normal observations with known unit standard deviation; real analyses need justified assumptions.", "Sample size n", 4, 100, 4, 16, {}),
  "stats-sampling": createVisual("distribution", "Repeated sample means form a distribution", "Increase sample size and see the idealized uncertainty of a mean estimate shrink.", "The standard error scales as 1/√n under independent observations; the central limit theorem describes sample means, not raw measurements.", "Sample size n", 4, 100, 4, 16, {}),
  sympy: createVisual("derivative", "A derivative is the local tangent slope", "Move the point of tangency along x² and watch the local slope change.", "The derivative of x² is 2x; symbolic expressions describe the relationship exactly.", "Point x₀", -2, 2, 0.1, 1, {}),
  "scikit-image": createVisual("image", "Segmentation turns pixels into regions", "Change the threshold and observe how the foreground mask changes.", "A global threshold can fail under uneven illumination; inspect intermediate masks before measuring regions.", "Segmentation threshold", 0.15, 0.85, 0.05, 0.5, {}),
  "scikit-learn": createVisual("classifier", "A decision boundary trades classification errors", "Move a simple classifier boundary and see how its predictions compare with known labels.", "A training score is not a generalization estimate; assess choices on held-out data.", "Decision boundary", 1, 5, 0.1, 3, {}),
  "matlab-bridge": createVisual("layout", "Index origins and memory shapes matter", "Select a storage order and inspect the element sequence in a small matrix.", "NumPy is zero-indexed and slices exclude the stop; validate a small hand-computable translation.", "Column-major order", 0, 1, 1, 0, {}),
  dataframes: createVisual("table", "Grouping keeps labels attached to summaries", "Switch sensor groups and watch the selected readings and group mean update.", "Group only observations with the same label, and report valid counts alongside summary values.", "Sensor group", 0, 1, 1, 0, {}),
  "data-io": createVisual("flow", "Data validation belongs at the file boundary", "Follow a file through parsing, validation, analysis, and a separate derived output.", "A successful parse does not prove that columns, units, row counts, or values are scientifically correct.", "Data stage", 0, 3, 1, 0, { steps: [["Raw file", "Preserve the source input unchanged."], ["Parse", "Read headers, delimiters, and expected columns."], ["Validate", "Check shape, dtype, range, units, and missingness."], ["Output", "Save derived data with provenance and metadata."]] }),
  "plotting-workflows": createVisual("series", "Aligned panels support fair comparisons", "Increase the number of plotted observations and compare a signal with its residual structure.", "Use shared axes only for the same quantity and units; label every panel.", "Observations", 4, 24, 2, 12, {}),
  "ode-modeling": createVisual("response", "A time constant controls cooling speed", "Adjust the time constant and compare the simulated temperature difference with exponential decay.", "The time constant is when the difference from ambient falls to 1/e of its initial value.", "Time constant τ", 0.5, 3, 0.1, 1.5, {}),
  "signal-filtering": createVisual("filter", "A low-pass filter attenuates high frequencies", "Move the cutoff and see how the frequency response separates passband from stopband.", "A digital cutoff must be below Nyquist; zero-phase forward-backward filtering is offline, not causal.", "Cutoff frequency", 2, 20, 1, 8, {}),
  systems: createVisual("response", "Damping changes a system's transient", "Adjust the time scale and inspect how an illustrative damped response settles.", "Check the full state and physical invariants; a smooth output curve alone does not validate a model.", "Decay time scale", 0.5, 3, 0.1, 1.2, { model: "damped" }),
  "stats-inference": createVisual("distribution", "A confidence interval describes a procedure", "Change sample size to see an idealized mean interval narrow while the population spread stays fixed.", "A 95% confidence procedure has long-run coverage under its assumptions; it is not a probability that this fixed interval contains the parameter.", "Sample size n", 4, 100, 4, 16, {}),
  regression: createVisual("linear", "Residuals reveal structure left by a fitted line", "Adjust the slope and watch prediction errors change for a small synthetic data set.", "Least squares minimizes squared residuals, but residual patterns still diagnose model misspecification.", "Slope", 0, 2, 0.05, 1, {}),
  reproducible: createVisual("flow", "A reproducible result records its ingredients", "Explore the information that must travel with an analysis for another person to rerun it.", "A seed makes a pseudorandom sequence repeatable; it does not make an analysis scientifically valid.", "Record stage", 0, 3, 1, 0, { steps: [["Inputs", "Record source, version, units, and file identity."], ["Settings", "Save parameters, seed, and analysis choices."], ["Environment", "Record Python and package versions."], ["Outputs", "Save results, tests, and rerun instructions."]] }),
  "capstone-workflow": createVisual("flow", "An experiment becomes a defensible report", "Step through the complete analysis from raw measurements to a cautious conclusion.", "Each stage should preserve enough evidence to audit data cleaning, model fit, uncertainty, and limitations.", "Project stage", 0, 3, 1, 0, { steps: [["Import", "Read and validate paired measurements."], ["Clean", "Keep only finite time-response pairs."], ["Fit", "Estimate slope, interval, and residual diagnostics."], ["Report", "Show units, evidence, uncertainty, and limits."]] }),
  quadrature: createVisual("area", "Quadrature approximates area with finite strips", "Increase the number of midpoint rectangles and watch the estimate approach the exact integral of x².", "The midpoint rule converges for smooth functions, but a practical error tolerance must still be checked.", "Number of intervals", 2, 20, 2, 6, {}),
  "symbolic-calculus": createVisual("derivative", "A limit explains a removable singularity", "Move x toward zero and compare sin(x)/x with its limiting value.", "The expression is undefined at zero, but its limit is one; direct substitution cannot establish the limit.", "Evaluate near zero", 0.2, 2, 0.1, 1, { model: "sinc" }),
  "control-systems": createVisual("response", "A first-order system approaches its steady state", "Adjust the time constant and see how quickly the step response approaches its gain.", "For G(s)=K/(τs+1), the output reaches about 63% of its final value at t=τ.", "Time constant τ", 0.5, 3, 0.1, 1.5, { model: "step" })
};

const codingExercises = {
  "python-workflow": {
    title: "Read a small measurement file",
    brief: "A script often starts by turning text from a file into useful values. Parse a simple comma-separated text table with a header row and return its measurements by name.",
    requirements: ["Accept text with a header followed by `name,value` rows.", "Strip surrounding whitespace and convert values to floats.", "Skip blank lines and return an empty dictionary for a header-only file."],
    starter: "def parse_measurements(text):\n    # Return {measurement_name: numeric_value}.\n    pass",
    tests: [
      { name: "Parse rows after the header", code: "assert parse_measurements('name,value\\ntemperature,21.5\\npressure,100.2') == {'temperature': 21.5, 'pressure': 100.2}" },
      { name: "Trim whitespace and skip blank lines", code: "assert parse_measurements('name,value\\n temp , 3.25 \\n\\n') == {'temp': 3.25}" },
      { name: "Handle a header with no data", code: "assert parse_measurements('name,value\\n') == {}" }
    ]
  },
  "python-control": {
    title: "Classify readings with a loop",
    brief: "Write a small function that counts readings below a threshold and readings at or above it. This combines iteration, a conditional, and a dictionary result.",
    requirements: ["Return counts under the keys `below` and `at_or_above`.", "A reading equal to the threshold belongs in `at_or_above`.", "Handle an empty input list."],
    starter: "def count_readings(values, threshold):\n    # Return counts below and at-or-above the threshold.\n    pass",
    tests: [
      { name: "Count both categories", code: "assert count_readings([1, 5, 6, 2, 5], 5) == {'below': 2, 'at_or_above': 3}" },
      { name: "Put equal values in the upper category", code: "assert count_readings([4, 4], 4) == {'below': 0, 'at_or_above': 2}" },
      { name: "Handle an empty list", code: "assert count_readings([], 3) == {'below': 0, 'at_or_above': 0}" }
    ]
  },
  "python-functions": {
    title: "Create a validated summary function",
    brief: "Build a reusable summary for a sequence of numeric readings. Return data from the function, and report an empty input as a clear error.",
    requirements: ["Return a dictionary with `count`, `mean`, `minimum`, and `maximum`.", "Raise `ValueError` if there are no readings.", "Do not modify the input."],
    starter: "def summarize_readings(values):\n    # Return count, mean, minimum, and maximum.\n    pass",
    tests: [
      { name: "Summarize several readings", code: "assert summarize_readings([2, 4, 9]) == {'count': 3, 'mean': 5.0, 'minimum': 2, 'maximum': 9}" },
      { name: "Reject an empty sequence", code: "try:\n    summarize_readings([])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" },
      { name: "Keep the caller's data unchanged", code: "values = [1, 3]\nsummarize_readings(values)\nassert values == [1, 3]" }
    ]
  },
  ecosystem: {
    title: "Calculate a mean for each group",
    brief: "Write a reusable function that summarizes measurements by sample name. Scientists often need to reduce raw observations to a useful summary without losing track of which sample they came from.",
    requirements: ["Accept a dictionary mapping names to lists of numbers.", "Return a dictionary with the mean for every non-empty group.", "Do not mutate the input."],
    starter: "def group_averages(groups):\n    # Return each group's mean without changing groups.\n    pass",
    tests: [
      { name: "Several groups", code: "assert group_averages({'control': [2, 4], 'treated': [3, 6, 9]}) == {'control': 3.0, 'treated': 6.0}" },
      { name: "Ignore empty groups", code: "assert group_averages({'empty': [], 'sample': [5]}) == {'sample': 5.0}" },
      { name: "Input stays unchanged", code: "data = {'a': [1, 3]}\nresult = group_averages(data)\nassert data == {'a': [1, 3]}" }
    ]
  },
  python: {
    title: "Filter usable measurements",
    brief: "Real datasets often contain missing values, invalid readings, or infinities. Build a small cleaning function that keeps only finite, non-negative numeric measurements.",
    requirements: ["Return a new list in the original order.", "Keep finite int and float values greater than or equal to zero.", "Discard None, strings, negative values, NaN, and infinity."],
    starter: "import math\n\ndef valid_measurements(values):\n    # Keep finite, non-negative numbers.\n    pass",
    tests: [
      { name: "Valid values only", code: "assert valid_measurements([2, None, -1, 0, 'bad', 4.5]) == [2, 0, 4.5]" },
      { name: "Reject non-finite numbers", code: "assert valid_measurements([float('nan'), float('inf'), 3]) == [3]" },
      { name: "Empty input", code: "assert valid_measurements([]) == []" }
    ]
  },
  numpy: {
    title: "Normalize rows of an array",
    brief: "Scale each row of a 2D array to unit length. This operation is common when comparing vectors whose magnitudes differ. A zero row should remain zero.",
    requirements: ["Use NumPy; return an array with the same shape.", "Divide each non-zero row by its Euclidean norm.", "Leave rows of all zeros unchanged."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef normalize_rows(values):\n    # Return row-wise L2-normalized values.\n    pass",
    tests: [
      { name: "Normalize ordinary rows", code: "result = normalize_rows([[3, 4], [5, 12]])\nassert np.allclose(result, [[0.6, 0.8], [5/13, 12/13]])" },
      { name: "Preserve zero rows", code: "assert np.array_equal(normalize_rows([[0, 0], [0, 2]]), [[0, 0], [0, 1]])" },
      { name: "Preserve shape", code: "assert normalize_rows([[1, 0, 0]]).shape == (1, 3)" }
    ]
  },
  matplotlib: {
    title: "Build a labeled signal plot",
    brief: "Create a plotting function that returns a Figure and Axes for a measured signal. Returning the objects makes the plot reusable in notebooks, reports, and tests.",
    requirements: ["Plot time against signal as one line.", "Label the axes exactly `Time (s)` and `Amplitude`.", "Set the title to `Measured signal` and return `(fig, ax)`."],
    packages: ["matplotlib"],
    starter: "import matplotlib.pyplot as plt\n\ndef make_signal_plot(time, signal):\n    # Create and return a labeled Figure and Axes.\n    pass",
    tests: [
      { name: "Return a Figure and Axes", code: "import matplotlib\nfig, ax = make_signal_plot([0, 1, 2], [1, 3, 2])\nassert isinstance(fig, matplotlib.figure.Figure)\nassert isinstance(ax, matplotlib.axes.Axes)" },
      { name: "Plot the input data", code: "fig, ax = make_signal_plot([0, 1, 2], [1, 3, 2])\nassert len(ax.lines) == 1\nassert list(ax.lines[0].get_xdata()) == [0, 1, 2]\nassert list(ax.lines[0].get_ydata()) == [1, 3, 2]" },
      { name: "Label the chart", code: "fig, ax = make_signal_plot([0, 1, 2], [1, 3, 2])\nassert ax.get_xlabel() == 'Time (s)' and ax.get_ylabel() == 'Amplitude'\nassert ax.get_title() == 'Measured signal'" }
    ]
  },
  scipy: {
    title: "Find the minimum of a noisy model",
    brief: "Use SciPy's optimizer to find the minimum of a one-dimensional quadratic. Do not hard-code the answer: the tests will use different parameters.",
    requirements: ["Minimize `f(x) = (x - center) ** 2 + offset` on the interval [lower, upper].", "Return `(x_min, f_min)` as ordinary Python floats.", "Use `scipy.optimize.minimize_scalar`."],
    packages: ["scipy"],
    starter: "from scipy.optimize import minimize_scalar\n\ndef find_minimum(center, offset, lower, upper):\n    # Return the minimizing x and the minimum function value.\n    pass",
    tests: [
      { name: "Find the minimum location", code: "x_min, f_min = find_minimum(2.5, 7, -5, 10)\nassert abs(x_min - 2.5) < 1e-4" },
      { name: "Return the minimum value", code: "x_min, f_min = find_minimum(2.5, 7, -5, 10)\nassert abs(f_min - 7) < 1e-6" },
      { name: "Handle a different interval", code: "x_min, _ = find_minimum(-1.25, 3, -4, 0)\nassert abs(x_min + 1.25) < 1e-4" }
    ]
  },
  help: {
    title: "Extract a column from records",
    brief: "Write a small data helper with a deliberate policy for missing fields. A clear contract is often more useful than a clever one-liner.",
    requirements: ["Accept a list of dictionaries and a field name.", "Return one item per input row, using None when that field is absent.", "Do not modify the input rows."],
    starter: "def extract_column(rows, field):\n    # Return the requested value from each row, or None if absent.\n    pass",
    tests: [
      { name: "Extract existing values", code: "assert extract_column([{'x': 2}, {'x': 5}], 'x') == [2, 5]" },
      { name: "Represent missing fields", code: "assert extract_column([{'x': 2}, {'y': 8}], 'x') == [2, None]" },
      { name: "Handle an empty table", code: "assert extract_column([], 'x') == []" }
    ]
  },
  "advanced-python": {
    title: "Implement a lazy chunk generator",
    brief: "Create a generator that yields consecutive chunks from any iterable. It should work with streams that cannot be indexed or measured in advance.",
    requirements: ["Yield lists of at most `size` items, in order.", "Do not consume the iterable all at once.", "Raise ValueError when size is not positive."],
    starter: "def chunks(items, size):\n    # Yield lists containing up to size items each.\n    pass",
    tests: [
      { name: "Chunk a sequence", code: "assert list(chunks([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]]" },
      { name: "Accept a one-shot iterator", code: "assert list(chunks(iter([1, 2]), 5)) == [[1, 2]]" },
      { name: "Reject invalid sizes", code: "try:\n    list(chunks([1], 0))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  "advanced-numpy": {
    title: "Compute pairwise distances",
    brief: "Given points stored one per row, return the Euclidean distance between every pair. Use broadcasting rather than nested Python loops.",
    requirements: ["Use NumPy broadcasting to form pairwise coordinate differences.", "Return a square array of shape `(number_of_points, number_of_points)`.", "Distances on the diagonal must be zero."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef pairwise_distances(points):\n    # Return the pairwise Euclidean distance matrix.\n    pass",
    tests: [
      { name: "Compute known distances", code: "result = pairwise_distances([[0, 0], [3, 4], [3, 0]])\nassert np.allclose(result, [[0, 5, 3], [5, 0, 4], [3, 4, 0]])" },
      { name: "Handle a single point", code: "assert np.array_equal(pairwise_distances([[2, 7]]), [[0]])" },
      { name: "Return a symmetric matrix", code: "result = pairwise_distances([[1, 2], [5, 8]])\nassert result.shape == (2, 2) and np.allclose(result, result.T)" }
    ]
  },
  debugging: {
    title: "Fix a fragile division helper",
    brief: "A downstream analysis should not crash when a denominator is zero. Implement a predictable contract and preserve valid negative ratios.",
    requirements: ["Return `None` when the denominator is zero.", "Otherwise return numerator divided by denominator.", "Do not catch or hide unrelated errors."],
    starter: "def safe_ratio(numerator, denominator):\n    # Return None only when denominator is zero.\n    pass",
    tests: [
      { name: "Divide ordinary values", code: "assert safe_ratio(9, 3) == 3" },
      { name: "Handle zero denominator", code: "assert safe_ratio(5, 0) is None" },
      { name: "Keep negative values meaningful", code: "assert safe_ratio(-6, 2) == -3" }
    ]
  },
  optimizing: {
    title: "Standardize array columns",
    brief: "Center and scale each feature column using NumPy. This is a common preprocessing step, and constant columns need special handling to avoid division by zero.",
    requirements: ["Subtract each column mean and divide by its population standard deviation.", "A constant column should become all zeros.", "Return an array without modifying the input."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef standardize_columns(data):\n    # Standardize each column; constant columns become zero.\n    pass",
    tests: [
      { name: "Center and scale columns", code: "result = standardize_columns([[1, 10], [2, 20], [3, 30]])\nassert np.allclose(result.mean(axis=0), [0, 0])\nassert np.allclose(result.std(axis=0), [1, 1])" },
      { name: "Handle constant features", code: "assert np.array_equal(standardize_columns([[1, 4], [3, 4]]), [[-1, 0], [1, 0]])" },
      { name: "Do not mutate input", code: "data = np.array([[1., 2.], [3., 4.]])\nbefore = data.copy()\nstandardize_columns(data)\nassert np.array_equal(data, before)" }
    ]
  },
  sparse: {
    title: "Sum sparse matrix rows",
    brief: "Use a SciPy sparse representation to total the rows of a matrix. The result should be a compact one-dimensional NumPy array, not a 2D matrix wrapper.",
    requirements: ["Convert the input to a CSR sparse matrix.", "Return row sums as a one-dimensional NumPy array.", "Support rows that contain only zeros."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy import sparse\n\ndef sparse_row_totals(data):\n    # Return one numeric total per row using a CSR matrix.\n    pass",
    tests: [
      { name: "Sum nonzero rows", code: "assert np.array_equal(sparse_row_totals([[1, 0, 2], [0, 3, 4]]), [3, 7])" },
      { name: "Preserve zero rows", code: "assert np.array_equal(sparse_row_totals([[0, 0], [5, 0]]), [0, 5])" },
      { name: "Return a flat array", code: "assert sparse_row_totals([[1, 2]]).shape == (1,)" }
    ]
  },
  images: {
    title: "Threshold an image",
    brief: "Turn a grayscale image into a binary mask. Pixel values strictly above the threshold should be foreground; values equal to it should not.",
    requirements: ["Accept a 2D array-like image and a numeric threshold.", "Return a Boolean NumPy array with the same shape.", "Use vectorized array operations."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef threshold_image(image, cutoff):\n    # Return a Boolean mask for pixels brighter than cutoff.\n    pass",
    tests: [
      { name: "Classify pixels", code: "assert np.array_equal(threshold_image([[0, 5], [10, 15]], 5), [[False, False], [True, True]])" },
      { name: "Return Boolean data", code: "assert threshold_image([[1]], 0).dtype == np.bool_" },
      { name: "Keep image dimensions", code: "assert threshold_image([[1, 2, 3]], 1).shape == (1, 3)" }
    ]
  },
  optimization: {
    title: "Minimize a measured objective",
    brief: "Use SciPy to locate the minimum of a bounded objective function. This task checks that you can pass a callable and bounds to a numerical solver and report its result.",
    requirements: ["Minimize `objective(x) = (x - target) ** 2 + 2` over [lower, upper].", "Return the minimizing x-coordinate as a float.", "Use `scipy.optimize.minimize_scalar` with bounded search."],
    packages: ["scipy"],
    starter: "from scipy.optimize import minimize_scalar\n\ndef minimize_objective(target, lower, upper):\n    # Return the x-coordinate of the bounded minimum.\n    pass",
    tests: [
      { name: "Find an interior minimum", code: "assert abs(minimize_objective(1.75, -4, 5) - 1.75) < 1e-4" },
      { name: "Handle a new target", code: "assert abs(minimize_objective(-2.2, -4, 1) + 2.2) < 1e-4" },
      { name: "Return a scalar", code: "assert isinstance(minimize_objective(0, -1, 1), float)" }
    ]
  },
  "c-interface": {
    title: "Prepare a native-friendly array",
    brief: "Numerical libraries written in C often require a specific dtype and contiguous memory. Convert arbitrary array-like input into a C-contiguous float64 array.",
    requirements: ["Use NumPy to return a C-contiguous array.", "Ensure the dtype is exactly float64.", "Preserve the input's values and shape."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef native_ready(data):\n    # Return a C-contiguous float64 array with the same shape.\n    pass",
    tests: [
      { name: "Convert dtype", code: "result = native_ready([[1, 2], [3, 4]])\nassert result.dtype == np.float64 and np.allclose(result, [[1, 2], [3, 4]])" },
      { name: "Ensure C-contiguous memory", code: "data = np.arange(12).reshape(3, 4).T\nassert native_ready(data).flags.c_contiguous" },
      { name: "Preserve shape", code: "assert native_ready([[1, 2, 3]]).shape == (1, 3)" }
    ]
  },
  statistics: {
    title: "Plot a distribution without hiding the data",
    brief: "Build a two-panel diagnostic figure for a one-dimensional sample: a histogram for shape and a horizontal box plot for quartiles and unusual values.",
    requirements: ["Accept at least two finite numeric observations.", "Return `(figure, axes)` with a histogram and horizontal box plot.", "Label the measurement axis and reject empty, multidimensional, or non-finite data."],
    packages: ["numpy", "matplotlib"],
    starter: "import numpy as np\nimport matplotlib.pyplot as plt\n\ndef plot_sample_distribution(values):\n    # Return a histogram and horizontal box plot for a validated sample.\n    pass",
    tests: [
      { name: "Render both complementary views", code: "fig, axes = plot_sample_distribution([1, 2, 2, 3, 12])\nassert len(axes) == 2 and len(axes[0].patches) > 0 and len(axes[1].lines) > 0" },
      { name: "Label the measurement axis", code: "fig, axes = plot_sample_distribution([2, 4, 6])\nassert axes[0].get_xlabel() == 'Measurement' and axes[1].get_xlabel() == 'Measurement'" },
      { name: "Reject invalid samples", code: "for values in ([1], [[1, 2], [3, 4]], [1, float('nan')]):\n    try:\n        plot_sample_distribution(values)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-probability": {
    title: "Update a probability with Bayes' rule",
    brief: "Calculate the probability of a condition after a positive test using its prevalence, sensitivity, and false-positive rate. Validate all probabilities before applying Bayes' rule.",
    requirements: ["Return P(condition | positive) as a Python float.", "Require all inputs in [0, 1] and a nonzero probability of a positive result.", "Do not confuse sensitivity with the posterior probability."],
    starter: "def posterior_probability(prevalence, sensitivity, false_positive_rate):\n    # Return P(condition | positive) using Bayes' rule.\n    pass",
    tests: [
      { name: "Account for a low base rate", code: "result = posterior_probability(0.01, 0.95, 0.05)\nassert abs(result - 0.16101694915254236) < 1e-12" },
      { name: "Handle a perfect test", code: "assert posterior_probability(0.2, 1, 0) == 1.0" },
      { name: "Reject invalid and impossible inputs", code: "for args in ((-0.1, 0.9, 0.1), (0.2, 1.1, 0.1), (0, 0, 0)):\n    try:\n        posterior_probability(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-simulation": {
    title: "Sample from a discrete distribution",
    brief: "Implement inverse-CDF sampling from a finite discrete probability model, using uniform random values. Validate the distribution instead of silently rescaling invalid probabilities.",
    requirements: ["Accept 1D outcomes, nonnegative probabilities summing to one, and uniforms in [0, 1).", "Use cumulative probabilities to map each uniform draw to an outcome.", "Return a NumPy array with the same shape as the uniforms."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef sample_discrete(outcomes, probabilities, uniforms):\n    # Map uniform draws to outcomes using the discrete inverse CDF.\n    pass",
    tests: [
      { name: "Map intervals to their outcomes", code: "u = np.array([0.0, 0.34, 0.35, 0.50, 0.90, 0.999])\nresult = sample_discrete([1, 2, 3, 4], [.35, .15, .40, .10], u)\nassert np.array_equal(result, [1, 1, 2, 3, 4, 4])" },
      { name: "Preserve the shape of batched draws", code: "u = np.array([[0.1, 0.4], [0.6, 0.95]])\nassert sample_discrete(['a', 'b'], [.5, .5], u).shape == u.shape" },
      { name: "Reject malformed probability models", code: "for args in (([1, 2], [.2, .2], [0.1]), ([1, 2], [.5, .5], [1.0]), ([1, 2], [-.1, 1.1], [.2])):\n    try:\n        sample_discrete(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-sampling": {
    title: "Build a bootstrap interval",
    brief: "Estimate uncertainty for the sample median with a seeded percentile bootstrap. Resample observations with replacement, preserve the sample size, and return the requested interval.",
    requirements: ["Return a `(lower, upper)` tuple of floats from bootstrap median estimates.", "Use a local `np.random.default_rng(seed)` and percentile quantiles.", "Require at least two finite values, positive resample count, and confidence in (0, 1)."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef bootstrap_median_interval(values, confidence=0.95, n_resamples=5000, seed=0):\n    # Return a seeded percentile bootstrap interval for the median.\n    pass",
    tests: [
      { name: "Contain a constant population value", code: "assert bootstrap_median_interval([4, 4, 4, 4]) == (4.0, 4.0)" },
      { name: "Repeat exactly with the same seed", code: "a = bootstrap_median_interval([1, 2, 4, 8, 16], n_resamples=500, seed=12)\nb = bootstrap_median_interval([1, 2, 4, 8, 16], n_resamples=500, seed=12)\nassert a == b" },
      { name: "Validate sample and resampling settings", code: "for args in (([1], .95, 100, 0), ([1, 2], 1, 100, 0), ([1, 2], .95, 0, 0)):\n    try:\n        bootstrap_median_interval(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-hypothesis": {
    title: "Report a one-sample t test",
    brief: "Compare a finite sample mean with a prespecified null value. Report the estimated difference, t statistic, two-sided p-value, and confidence interval for the difference.",
    requirements: ["Use the sample standard deviation and Student t distribution with n−1 degrees of freedom.", "Return a dictionary with `difference`, `t_statistic`, `p_value`, and `confidence_interval`.", "Reject fewer than two observations or confidence outside (0, 1)."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import t\n\ndef one_sample_report(values, null_mean, confidence=0.95):\n    # Return the estimate, t statistic, two-sided p-value, and interval.\n    pass",
    tests: [
      { name: "Report a known mean difference", code: "r = one_sample_report([2, 4, 6, 8], 5)\nassert r['difference'] == 0 and abs(r['t_statistic']) < 1e-12 and r['p_value'] == 1.0" },
      { name: "Return an interval around the estimated difference", code: "r = one_sample_report([10, 11, 12, 13, 14], 10)\nlo, hi = r['confidence_interval']\nassert lo <= r['difference'] <= hi and lo < hi and 0 <= r['p_value'] <= 1" },
      { name: "Reject invalid sample size and confidence", code: "for args in (([2], 1, .95), ([1, 2], 0, 1)):\n    try:\n        one_sample_report(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-comparisons": {
    title: "Compare two independent groups",
    brief: "Estimate the mean difference between two independent groups and run Welch's two-sample t test, which does not assume equal population variances.",
    requirements: ["Return a dictionary with `difference`, `t_statistic`, and two-sided `p_value`.", "Use `scipy.stats.ttest_ind(..., equal_var=False)`.", "Require at least two finite observations in each group."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import ttest_ind\n\ndef compare_independent_groups(group_a, group_b):\n    # Return the mean difference and Welch test results.\n    pass",
    tests: [
      { name: "Estimate difference in the requested direction", code: "r = compare_independent_groups([5, 6, 7], [1, 2, 3])\nassert r['difference'] == 4 and r['t_statistic'] > 0 and r['p_value'] < 0.05" },
      { name: "Return a valid p-value for no difference", code: "r = compare_independent_groups([1, 2, 3, 4], [1, 2, 3, 4])\nassert r['difference'] == 0 and r['p_value'] == 1.0" },
      { name: "Reject invalid groups", code: "for a, b in (([1], [1, 2]), ([1, float('nan')], [2, 3])):\n    try:\n        compare_independent_groups(a, b)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-categorical": {
    title: "Analyze a contingency table",
    brief: "Run a chi-square test of independence on a two-dimensional table of observed counts. Return expected counts so the chi-square approximation can be examined.",
    requirements: ["Use `scipy.stats.chi2_contingency` with continuity correction disabled.", "Return statistic, p-value, degrees of freedom, and expected counts.", "Reject non-2D, negative, non-integer, or zero-total tables."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import chi2_contingency\n\ndef analyze_contingency_table(observed):\n    # Return chi-square independence results and expected counts.\n    pass",
    tests: [
      { name: "Find association in a table", code: "r = analyze_contingency_table([[30, 10], [20, 40]])\nassert r['degrees_of_freedom'] == 1 and r['p_value'] < 0.001\nassert np.allclose(r['expected'], [[20, 20], [30, 30]])" },
      { name: "Return a non-significant result for independence", code: "r = analyze_contingency_table([[10, 10], [10, 10]])\nassert r['p_value'] == 1.0 and np.array_equal(r['expected'], [[10, 10], [10, 10]])" },
      { name: "Reject invalid count tables", code: "for table in ([[1, -1], [2, 3]], [[1.5, 2], [3, 4]], [[0, 0], [0, 0]], [1, 2]):\n    try:\n        analyze_contingency_table(table)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  "stats-design": {
    title: "Plan a two-group sample size",
    brief: "Use a two-sided normal approximation to estimate the sample size per group needed to detect a scientifically meaningful difference with specified type I error and power.",
    requirements: ["Use the approximation 2σ²(z₁₋α/₂+z_power)²/Δ² and round up.", "Return a positive integer number of participants per group.", "Validate positive effect and standard deviation, alpha in (0, 1), and power in (0.5, 1)."],
    packages: ["numpy", "scipy"],
    starter: "import math\nfrom scipy.stats import norm\n\ndef sample_size_per_group(effect, standard_deviation, alpha=0.05, power=0.8):\n    # Return the approximate sample size per group, rounded up.\n    pass",
    tests: [
      { name: "Calculate a known planning estimate", code: "assert sample_size_per_group(2, 5, .05, .8) == 99" },
      { name: "Smaller effects require larger samples", code: "assert sample_size_per_group(1, 5) > sample_size_per_group(2, 5)" },
      { name: "Reject impossible planning inputs", code: "for args in ((0, 1, .05, .8), (1, 0, .05, .8), (1, 1, 1, .8), (1, 1, .05, .5)):\n    try:\n        sample_size_per_group(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  sympy: {
    title: "Differentiate a symbolic expression",
    brief: "Use SymPy to differentiate an expression with respect to a supplied symbol. The result must remain symbolic and work for expressions other than the example.",
    requirements: ["Accept a SymPy expression and symbol.", "Return its symbolic derivative using SymPy.", "Do not substitute a numeric value."],
    packages: ["sympy"],
    starter: "import sympy as sp\n\ndef symbolic_derivative(expression, symbol):\n    # Return the symbolic derivative of expression.\n    pass",
    tests: [
      { name: "Differentiate a polynomial", code: "x = sp.symbols('x')\nassert sp.simplify(symbolic_derivative(x**3 + 2*x, x) - (3*x**2 + 2)) == 0" },
      { name: "Differentiate a different expression", code: "x = sp.symbols('x')\nassert sp.simplify(symbolic_derivative(sp.sin(x), x) - sp.cos(x)) == 0" },
      { name: "Return a symbolic expression", code: "x = sp.symbols('x')\nassert isinstance(symbolic_derivative(x**2, x), sp.Expr)" }
    ]
  },
  "scikit-image": {
    title: "Create a segmentation mask",
    brief: "Write a simple intensity-based segmentation step for a grayscale image. scikit-image workflows often combine such masks with richer filters and measurements.",
    requirements: ["Return a Boolean NumPy array.", "Classify pixels greater than or equal to the threshold as foreground.", "Keep the input shape unchanged."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef segment_bright_pixels(image, threshold):\n    # Return a Boolean mask for pixels >= threshold.\n    pass",
    tests: [
      { name: "Segment foreground pixels", code: "assert np.array_equal(segment_bright_pixels([[0, 5], [6, 9]], 5), [[False, True], [True, True]])" },
      { name: "Return a Boolean mask", code: "assert segment_bright_pixels([[2]], 1).dtype == np.bool_" },
      { name: "Preserve image shape", code: "assert segment_bright_pixels([[0, 1, 2]], 1).shape == (1, 3)" }
    ]
  },
  "scikit-learn": {
    title: "Evaluate classifier predictions",
    brief: "Implement accuracy as a model evaluation metric. A good metric helper should validate its input rather than quietly reporting a misleading score.",
    requirements: ["Return the fraction of predictions equal to their labels.", "Raise ValueError if the input lengths differ or are empty.", "Return a float between 0 and 1."],
    starter: "def accuracy_score(actual, predicted):\n    # Validate inputs and return the fraction correct.\n    pass",
    tests: [
      { name: "Calculate accuracy", code: "assert accuracy_score([1, 0, 1, 1], [1, 1, 1, 0]) == 0.5" },
      { name: "Reject mismatched lengths", code: "try:\n    accuracy_score([1], [])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" },
      { name: "Reject empty inputs", code: "try:\n    accuracy_score([], [])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  "matlab-bridge": {
    title: "Translate matrix multiplication correctly",
    brief: "In MATLAB, `*` means matrix multiplication. NumPy uses `*` for element-wise multiplication and `@` for matrix multiplication. Write the equivalent operation explicitly.",
    requirements: ["Accept array-like left and right matrices.", "Return their matrix product using NumPy semantics.", "Let incompatible dimensions raise a useful error."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef matrix_product(left, right):\n    # Return the matrix product of left and right.\n    pass",
    tests: [
      { name: "Multiply rectangular matrices", code: "assert np.array_equal(matrix_product([[1, 2, 3], [4, 5, 6]], [[1, 2], [3, 4], [5, 6]]), [[22, 28], [49, 64]])" },
      { name: "Distinguish matrix and element-wise products", code: "assert np.array_equal(matrix_product([[1, 2]], [[3], [4]]), [[11]])" },
      { name: "Support NumPy input", code: "assert np.array_equal(matrix_product(np.eye(2), [2, 3]), [2, 3])" }
    ]
  },
  "linear-algebra": {
    title: "Solve a system without forming an inverse",
    brief: "Solve `A @ x = b` for x. Use the numerical linear algebra routine intended for solving a system instead of computing a matrix inverse.",
    requirements: ["Use `numpy.linalg.solve`.", "Return a one-dimensional solution vector.", "Work for different nonsingular square systems."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef solve_system(matrix, rhs):\n    # Solve matrix @ x = rhs.\n    pass",
    tests: [
      { name: "Solve a two-variable system", code: "assert np.allclose(solve_system([[3, 1], [1, 2]], [9, 8]), [2, 3])" },
      { name: "Solve a new system", code: "a = np.array([[4, 1], [2, 3]])\nx = solve_system(a, [9, 13])\nassert np.allclose(a @ x, [9, 13])" },
      { name: "Return a vector", code: "assert solve_system([[1, 0], [0, 1]], [5, 6]).shape == (2,)" }
    ]
  },
  dataframes: {
    title: "Summarize sensor data from CSV",
    brief: "Read a CSV table with pandas, coerce malformed readings to missing values, and compute a mean per sensor. Real-world data imports need deliberate type and missing-data handling.",
    requirements: ["Read the CSV text using pandas.", "Ignore rows whose reading is missing or not numeric.", "Return a dictionary mapping each sensor name to its mean."],
    packages: ["pandas"],
    starter: "from io import StringIO\nimport pandas as pd\n\ndef mean_by_sensor(csv_text):\n    # Parse, clean, and group the sensor readings.\n    pass",
    tests: [
      { name: "Group and average measurements", code: "text = 'sensor,value\\nA,2\\nA,4\\nB,9\\n'\nassert mean_by_sensor(text) == {'A': 3.0, 'B': 9.0}" },
      { name: "Ignore malformed readings", code: "text = 'sensor,value\\nA,2\\nA,unknown\\nB,8\\n'\nassert mean_by_sensor(text) == {'A': 2.0, 'B': 8.0}" },
      { name: "Handle missing readings", code: "text = 'sensor,value\\nA,\\nB,6\\n'\nassert mean_by_sensor(text) == {'B': 6.0}" }
    ]
  },
  "data-io": {
    title: "Load a numeric CSV safely",
    brief: "Load a headered comma-separated table of numeric measurements into an array. Keep the parsing step separate from the analysis so it is easy to test and reuse.",
    requirements: ["Accept CSV content as text with one header row.", "Use NumPy to parse numeric values and commas.", "Return a 2D array, including when there is only one data row."],
    packages: ["numpy"],
    starter: "from io import StringIO\nimport numpy as np\n\ndef load_numeric_csv(text):\n    # Parse headered numeric CSV content into a 2D array.\n    pass",
    tests: [
      { name: "Load a table", code: "result = load_numeric_csv('time,temp\\n0,20\\n1,22\\n')\nassert np.array_equal(result, [[0, 20], [1, 22]])" },
      { name: "Preserve a single-row table shape", code: "assert load_numeric_csv('x,y\\n3,4\\n').shape == (1, 2)" },
      { name: "Parse floating-point values", code: "assert np.allclose(load_numeric_csv('a,b\\n0.5,1.25\\n'), [[0.5, 1.25]])" }
    ]
  },
  "plotting-workflows": {
    title: "Compare measurements and a model",
    brief: "Compose a useful comparison plot with measured data and a model prediction. Return the axes so a notebook or report can further customize the figure.",
    requirements: ["Plot measurements as markers and model predictions as a line.", "Include a legend and labeled axes.", "Return the Axes object."],
    packages: ["matplotlib"],
    starter: "import matplotlib.pyplot as plt\n\ndef compare_signals(time, measured, model):\n    # Plot observations and a model prediction on one Axes.\n    pass",
    tests: [
      { name: "Draw both data series", code: "ax = compare_signals([0, 1], [1, 3], [1, 2])\nassert len(ax.lines) == 2" },
      { name: "Label both series", code: "ax = compare_signals([0, 1], [1, 3], [1, 2])\nassert [line.get_label() for line in ax.lines] == ['Measured', 'Model']" },
      { name: "Label axes and show a legend", code: "ax = compare_signals([0, 1], [1, 3], [1, 2])\nassert ax.get_xlabel() == 'Time (s)' and ax.get_ylabel() == 'Value'\nassert ax.get_legend() is not None" }
    ]
  },
  calculus: {
    title: "Approximate a derivative from function values",
    brief: "Implement a central finite-difference derivative. Use the provided step size rather than a fixed hidden constant, and validate that the step is positive.",
    requirements: ["Approximate f'(x) with `(f(x+h) - f(x-h)) / (2h)`.", "Accept any callable function.", "Raise ValueError if h is zero or negative."],
    starter: "def central_derivative(function, x, h):\n    # Return a central finite-difference approximation.\n    pass",
    tests: [
      { name: "Differentiate a quadratic", code: "assert abs(central_derivative(lambda x: x*x, 3, 1e-4) - 6) < 1e-6" },
      { name: "Differentiate a smooth nonlinear function", code: "import math\nassert abs(central_derivative(math.sin, 0.4, 1e-5) - math.cos(0.4)) < 1e-8" },
      { name: "Reject invalid steps", code: "try:\n    central_derivative(lambda x: x, 1, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  "ode-modeling": {
    title: "Integrate an initial-value problem",
    brief: "Simulate exponential decay, `dy/dt = -k y`, from an initial concentration. Return the solver's values at the requested time points.",
    requirements: ["Use `scipy.integrate.solve_ivp` with explicit evaluation times.", "Set solver tolerances tightly enough to meet the requested accuracy.", "Return values aligned with the supplied time points."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef simulate_decay(rate, initial, times):\n    # Integrate dy/dt = -rate*y at the requested times.\n    pass",
    tests: [
      { name: "Match the analytical solution", code: "times = np.linspace(0, 3, 9)\nresult = simulate_decay(0.7, 5, times)\nassert np.allclose(result, 5*np.exp(-0.7*times), rtol=2e-4, atol=1e-6)" },
      { name: "Return one value per requested time", code: "assert simulate_decay(1, 2, [0, 0.5, 1]).shape == (3,)" },
      { name: "Handle a zero initial condition", code: "assert np.allclose(simulate_decay(2, 0, [0, 1, 2]), 0)" }
    ]
  },
  "signal-spectrum": {
    title: "Find the dominant signal frequency",
    brief: "Estimate the strongest non-zero frequency in a sampled real signal using the FFT. The sample rate is essential for converting FFT bins into physical frequency units.",
    requirements: ["Use `numpy.fft.rfft` and `rfftfreq`.", "Ignore the zero-frequency (DC) component.", "Return the dominant frequency in hertz."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef dominant_frequency(signal, sample_rate):\n    # Return the strongest non-zero frequency in Hz.\n    pass",
    tests: [
      { name: "Detect a sinusoid", code: "rate = 128\nt = np.arange(256) / rate\nsignal = np.sin(2*np.pi*8*t)\nassert abs(dominant_frequency(signal, rate) - 8) < 1e-9" },
      { name: "Ignore a constant offset", code: "rate = 100\nt = np.arange(200) / rate\nsignal = 7 + np.sin(2*np.pi*5*t)\nassert abs(dominant_frequency(signal, rate) - 5) < 1e-9" },
      { name: "Use the supplied sample rate", code: "t = np.arange(300) / 300\nsignal = np.sin(2*np.pi*12*t)\nassert abs(dominant_frequency(signal, 300) - 12) < 1e-9" }
    ]
  },
  "signal-filtering": {
    title: "Design a low-pass filter",
    brief: "Remove high-frequency noise from a sampled signal with a Butterworth low-pass filter. Use second-order sections and zero-phase filtering for this offline analysis.",
    requirements: ["Design the filter with `scipy.signal.butter` and `output='sos'`.", "Apply `sosfiltfilt` using the provided sample rate.", "Return a filtered array with the same shape."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.signal import butter, sosfiltfilt\n\ndef lowpass_filter(signal, cutoff, sample_rate):\n    # Filter the signal with a stable low-pass Butterworth filter.\n    pass",
    tests: [
      { name: "Preserve a constant signal", code: "result = lowpass_filter(np.full(200, 3.0), 5, 100)\nassert np.allclose(result, 3, atol=1e-6)" },
      { name: "Attenuate high-frequency noise", code: "rate = 100\nt = np.arange(500) / rate\nlow = np.sin(2*np.pi*2*t)\nnoisy = low + 0.5*np.sin(2*np.pi*20*t)\nfiltered = lowpass_filter(noisy, 5, rate)\nassert np.std(filtered[30:-30] - low[30:-30]) < 0.1" },
      { name: "Keep the input shape", code: "assert lowpass_filter(np.ones(100), 10, 100).shape == (100,)" }
    ]
  },
  systems: {
    title: "Simulate a damped oscillator",
    brief: "Model a unit-mass spring-damper system: `x'' + 2*zeta*omega*x' + omega**2*x = 0`. Rewrite it as a pair of first-order equations and simulate position over time.",
    requirements: ["Use `solve_ivp` for the state `[position, velocity]`.", "Accept damping ratio, natural frequency, and initial position.", "Return position at every requested time point."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef oscillator_position(damping, omega, initial_position, times):\n    # Integrate the second-order oscillator as a first-order system.\n    pass",
    tests: [
      { name: "Return the initial position", code: "times = np.linspace(0, 4, 41)\nresult = oscillator_position(0.2, 2, 3, times)\nassert abs(result[0] - 3) < 1e-8" },
      { name: "Return a trace matching the time grid", code: "assert oscillator_position(0.1, 1, 1, [0, 0.5, 1]).shape == (3,)" },
      { name: "Damping reduces late-time motion", code: "times = np.linspace(0, 10, 101)\nresult = oscillator_position(0.3, 2, 1, times)\nassert abs(result[-1]) < 0.2" }
    ]
  },
  "stats-inference": {
    title: "Compute a t confidence interval",
    brief: "Estimate a two-sided confidence interval for the mean when population variance is unknown. Use the sample standard deviation and Student's t critical value.",
    requirements: ["Return the lower and upper bounds as floats.", "Use sample standard deviation (ddof=1) and the t distribution.", "Raise ValueError for fewer than two observations or confidence outside (0, 1)."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.stats import t\n\ndef mean_confidence_interval(values, confidence=0.95):\n    # Return a two-sided Student t interval for the population mean.\n    pass",
    tests: [
      { name: "Center the interval on the sample mean", code: "lo, hi = mean_confidence_interval([2, 4, 6, 8])\nassert abs((lo + hi)/2 - 5) < 1e-10" },
      { name: "Wider confidence gives a wider interval", code: "narrow = mean_confidence_interval([1, 2, 3, 4, 5], 0.8)\nwide = mean_confidence_interval([1, 2, 3, 4, 5], 0.99)\nassert (wide[1]-wide[0]) > (narrow[1]-narrow[0])" },
      { name: "Validate sample size", code: "try:\n    mean_confidence_interval([3])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  regression: {
    title: "Fit a linear trend with least squares",
    brief: "Fit `y = slope*x + intercept` with NumPy's least-squares solver. Return the parameters and avoid relying on a noiseless or perfectly centered dataset.",
    requirements: ["Build a design matrix with a slope column and an intercept column.", "Use `numpy.linalg.lstsq`.", "Return `(slope, intercept)` as floats."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef linear_fit(x, y):\n    # Return least-squares slope and intercept.\n    pass",
    tests: [
      { name: "Fit an exact trend", code: "slope, intercept = linear_fit([0, 1, 2, 3], [4, 6, 8, 10])\nassert abs(slope - 2) < 1e-10 and abs(intercept - 4) < 1e-10" },
      { name: "Fit a trend with residual error", code: "slope, intercept = linear_fit([0, 1, 2, 3], [1, 2, 2, 4])\nassert abs(slope - 0.9) < 1e-10 and abs(intercept - 0.9) < 1e-10" },
      { name: "Return scalar parameters", code: "result = linear_fit([1, 2], [3, 5])\nassert len(result) == 2 and all(np.isscalar(v) for v in result)" }
    ]
  },
  reproducible: {
    title: "Generate a reproducible simulation",
    brief: "Create a Gaussian noise sample with an explicit local random generator. Reproducible simulations should not depend on global random state or change when unrelated code draws random numbers.",
    requirements: ["Use `np.random.default_rng(seed)`.", "Return `size` independent standard-normal samples.", "Reject non-positive sizes."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef simulate_noise(size, seed):\n    # Return reproducible samples from a standard normal distribution.\n    pass",
    tests: [
      { name: "Repeat exactly with the same seed", code: "assert np.array_equal(simulate_noise(20, 42), simulate_noise(20, 42))" },
      { name: "Generate the requested size", code: "assert simulate_noise(123, 1).shape == (123,)" },
      { name: "Reject an invalid size", code: "try:\n    simulate_noise(0, 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  "capstone-workflow": {
    title: "Complete the experimental-data analysis",
    brief: "Turn CSV text into a cleaned analysis, least-squares model, slope confidence interval, diagnostic figure, and reproducible written report.",
    requirements: ["Parse the required `time_min` and `temperature_c` columns; coerce invalid or missing readings and drop only non-finite pairs.", "Fit a line and report its slope, intercept, mean temperature, valid count, and RMSE.", "Calculate a Student's t confidence interval for the slope; require at least three valid points and a confidence level in (0, 1).", "Return a Matplotlib figure with observations, fitted line, labeled axes, legend, and confidence band.", "Return a report string stating the method, valid sample count, estimate, interval, and cautious conclusion."],
    packages: ["numpy", "scipy", "matplotlib"],
    starter: `import csv
from io import StringIO
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import t

SAMPLE_CSV = """time_min,temperature_c
0,20.1
1,20.3
2,20.4
3,20.7
4,20.8
5,21.1
6,21.3
7,21.4
8,21.8
9,21.9
10,invalid
11,22.3
12,
"""

def analyze_experiment(csv_text, confidence=0.95):
    # 1. Parse the CSV and validate its required columns.
    # 2. Convert both columns and keep only finite paired observations.
    # 3. Fit y = slope*x + intercept with np.linalg.lstsq.
    # 4. Estimate residual variance, slope standard error, and t interval.
    # 5. Plot observations, fit, and confidence band; write a short report.
    raise NotImplementedError

# After implementing the function, uncomment to inspect your report:
# result = analyze_experiment(SAMPLE_CSV)
# print(result["report"])`,
    tests: [
      { name: "Parse CSV and remove invalid pairs", code: "result = analyze_experiment(SAMPLE_CSV)\nassert result['count'] == 11 and np.isfinite(result['mean'])" },
      { name: "Recover a known linear model", code: "data = 'time_min,temperature_c\\n0,1\\n1,3\\n2,5\\n3,7\\n'\nresult = analyze_experiment(data)\nassert abs(result['slope'] - 2) < 1e-10 and abs(result['intercept'] - 1) < 1e-10" },
      { name: "Estimate a nonzero slope interval", code: "data = 'time_min,temperature_c\\n0,1\\n1,2.1\\n2,2.8\\n3,4.2\\n4,4.9\\n'\nresult = analyze_experiment(data)\nlo, hi = result['slope_ci']\nassert lo <= result['slope'] <= hi and lo < hi" },
      { name: "Show measurements and uncertainty", code: "result = analyze_experiment(SAMPLE_CSV)\nax = result['axes']\nassert len(ax.lines) >= 1 and len(ax.collections) >= 2\nassert ax.get_xlabel() == 'Time (min)' and ax.get_ylabel() == 'Temperature (°C)'\nassert ax.get_legend() is not None" },
      { name: "Write a reproducible report", code: "report = analyze_experiment(SAMPLE_CSV)['report']\nassert 'Method:' in report and 'Valid observations: 11' in report\nassert 'confidence interval' in report and 'Conclusion:' in report" },
      { name: "Reject an undersized sample", code: "try:\n    analyze_experiment('time_min,temperature_c\\n0,2\\n1,3\\n')\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError for fewer than three valid points')" }
    ]
  },
  quadrature: {
    title: "Integrate a function with an error estimate",
    brief: "Use adaptive quadrature to evaluate a definite integral. Return both the integral estimate and SciPy's estimate of absolute error so downstream code can decide whether the result is precise enough.",
    requirements: ["Use `scipy.integrate.quad`.", "Return `(integral, estimated_error)` as floats.", "Support arbitrary scalar-valued functions and finite bounds."],
    packages: ["scipy"],
    starter: "from scipy.integrate import quad\n\ndef integrate_function(function, lower, upper):\n    # Return the integral and estimated absolute error.\n    pass",
    tests: [
      { name: "Integrate a polynomial", code: "value, error = integrate_function(lambda x: x*x, 0, 2)\nassert abs(value - 8/3) < 1e-10 and error >= 0" },
      { name: "Integrate a transcendental function", code: "import math\nvalue, _ = integrate_function(math.sin, 0, math.pi)\nassert abs(value - 2) < 1e-10" },
      { name: "Handle reversed bounds", code: "value, _ = integrate_function(lambda x: x, 0, 1)\nreverse, _ = integrate_function(lambda x: x, 1, 0)\nassert abs(value + reverse) < 1e-12" }
    ]
  },
  "symbolic-calculus": {
    title: "Compute definite and indefinite integrals",
    brief: "Use SymPy to integrate an expression exactly. Return an antiderivative when no bounds are supplied, or a definite integral when both bounds are given.",
    requirements: ["Accept an expression and integration variable.", "Use exact symbolic integration; do not convert results to floats.", "Reject the case where only one integration bound is supplied."],
    packages: ["sympy"],
    starter: "import sympy as sp\n\ndef symbolic_integral(expression, variable, lower=None, upper=None):\n    # Return an exact indefinite or definite integral.\n    pass",
    tests: [
      { name: "Return an antiderivative", code: "x = sp.symbols('x')\nresult = symbolic_integral(x**2, x)\nassert sp.simplify(sp.diff(result, x) - x**2) == 0" },
      { name: "Evaluate an exact definite integral", code: "x = sp.symbols('x')\nassert symbolic_integral(x**2, x, 0, 2) == sp.Rational(8, 3)" },
      { name: "Reject a single bound", code: "x = sp.symbols('x')\ntry:\n    symbolic_integral(x, x, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  "control-systems": {
    title: "Simulate a transfer-function step response",
    brief: "Represent a first-order LTI system, `G(s) = gain / (tau*s + 1)`, and compute its unit-step response at requested times, as you might with a basic MATLAB `tf` and `step` workflow.",
    requirements: ["Use `scipy.signal.TransferFunction` and `scipy.signal.step`.", "Return the output values on the supplied time grid.", "Raise ValueError for a non-positive time constant."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.signal import TransferFunction, step\n\ndef step_response(gain, time_constant, times):\n    # Return the first-order system's unit-step response.\n    pass",
    tests: [
      { name: "Match the analytical response", code: "times = np.array([0, 1, 2, 3], dtype=float)\nresult = step_response(2, 3, times)\nexpected = 2*(1-np.exp(-times/3))\nassert np.allclose(result, expected, atol=1e-8)" },
      { name: "Approach the system's steady-state gain", code: "assert abs(step_response(4, 2, [0, 100])[-1] - 4) < 1e-8" },
      { name: "Validate the time constant", code: "try:\n    step_response(1, 0, [0, 1])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  }
};

const supplementaryCodingExercises = {
  "python-control": [
    {
      title: "Rank a Monty Python sketch festival",
      brief: "A mock festival collected audience ratings for Monty Python sketches. Aggregate repeated ratings and rank the sketches without relying on fixed input order.",
      requirements: ["Accept a non-empty list of `(title, rating)` pairs; titles must be non-empty strings and ratings integers from 1 to 5.", "Strip surrounding whitespace from titles and return a list of dictionaries with `title`, `votes`, and `mean_rating`.", "Sort by mean rating descending, then title alphabetically; raise `ValueError` for malformed reviews."],
      starter: "def rank_sketch_ratings(reviews):\n    # Return aggregated ratings, ranked from highest to lowest.\n    pass",
      tests: [
        { name: "Aggregate repeated ratings and rank by average", code: "reviews = [('Sketch B', 4), ('Sketch A', 5), ('Sketch B', 5), ('Sketch A', 3), ('Sketch C', 4)]\nassert rank_sketch_ratings(reviews) == [{'title': 'Sketch B', 'votes': 2, 'mean_rating': 4.5}, {'title': 'Sketch A', 'votes': 2, 'mean_rating': 4.0}, {'title': 'Sketch C', 'votes': 1, 'mean_rating': 4.0}]" },
        { name: "Normalize titles and break ties alphabetically", code: "result = rank_sketch_ratings([(' Zulu ', 4), ('Alpha', 4)])\nassert [item['title'] for item in result] == ['Alpha', 'Zulu']" },
        { name: "Reject empty and malformed reviews", code: "for reviews in ([], [('', 4)], [('Sketch', 6)], [('Sketch', True)], [('Sketch', 3, 'extra')]):\n    try:\n        rank_sketch_ratings(reviews)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  statistics: [
    {
      title: "Summarize a sample without hiding its spread",
      brief: "Return count, mean, median, and sample standard deviation for a one-dimensional sample. Reject data that cannot support these statistics.",
      requirements: ["Use NumPy and return a dictionary with `count`, `mean`, `median`, and `sample_std`.", "Require at least two finite observations.", "Use `ddof=1` for the sample standard deviation."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef describe_sample(values):\n    # Return count, mean, median, and sample standard deviation.\n    pass",
      tests: [
        { name: "Summarize a sample", code: "result = describe_sample([1, 2, 4, 8])\nassert result['count'] == 4\nassert result['mean'] == 3.75 and result['median'] == 3\nassert np.isclose(result['sample_std'], np.std([1, 2, 4, 8], ddof=1))" },
        { name: "Keep robust and non-robust summaries distinct", code: "result = describe_sample([1, 2, 3, 100])\nassert result['mean'] == 26.5 and result['median'] == 2.5" },
        { name: "Reject too few or non-finite observations", code: "for values in ([3], [1, float('nan')]):\n    try:\n        describe_sample(values)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Compare two groups with a permutation test",
      brief: "Test whether two independent groups have different means by shuffling their pooled observations. Return the observed mean difference and a reproducible two-sided Monte Carlo p-value.",
      requirements: ["Return `(mean_a - mean_b, p_value)` as floats.", "Preserve the original group sizes in every shuffle and count differences at least as extreme as observed.", "Use `np.random.default_rng(seed)` with the add-one p-value correction; reject groups with fewer than two finite observations or a non-positive resample count."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef permutation_mean_test(group_a, group_b, n_resamples, seed):\n    # Return the observed mean difference and a two-sided permutation p-value.\n    pass",
      tests: [
        { name: "Detect a clear difference between groups", code: "difference, p_value = permutation_mean_test([1, 2, 3, 4, 5], [8, 9, 10, 11, 12], 1000, 7)\nassert difference == -7 and 0 < p_value < 0.05" },
        { name: "Repeat exactly with the same seed", code: "first = permutation_mean_test([2, 4, 8], [3, 5, 7], 250, 13)\nsecond = permutation_mean_test([2, 4, 8], [3, 5, 7], 250, 13)\nassert first == second" },
        { name: "Reject undersized groups and invalid resample counts", code: "for args in (([1], [2, 3], 100, 1), ([1, 2], [3, 4], 0, 1)):\n    try:\n        permutation_mean_test(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-simulation": [
    {
      title: "Generate normal samples with Box–Muller",
      brief: "Construct standard normal draws from pairs of independent uniform draws using the Box–Muller transform. This makes the transformation behind a standard simulation algorithm explicit.",
      requirements: ["Return `2 * n` standard-normal samples as a NumPy array.", "Use a local seeded Generator and keep both transformed coordinates.", "Reject non-positive sample counts."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef box_muller_normals(n, seed):\n    # Return 2*n standard normal samples from uniform draws.\n    pass",
      tests: [
        { name: "Return both normal values per pair", code: "assert box_muller_normals(2500, 7).shape == (5000,)" },
        { name: "Match standard normal moments", code: "z = box_muller_normals(10000, 42)\nassert abs(z.mean()) < 0.04 and abs(z.std() - 1) < 0.04" },
        { name: "Be reproducible and validate count", code: "assert np.array_equal(box_muller_normals(10, 3), box_muller_normals(10, 3))\ntry:\n    box_muller_normals(0, 3)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Sample Beta(2, 4) by rejection",
      brief: "Implement rejection sampling with a Uniform(0,1) proposal. Use the Beta(2,4) density and its valid envelope constant, then report the observed acceptance rate.",
      requirements: ["Return `(samples, acceptance_rate)` with exactly `n` accepted values in (0,1).", "Use the rejection probability `(256/27) * y * (1-y)**3` and a seeded Generator.", "Reject non-positive sample counts."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef sample_beta_rejection(n, seed):\n    # Generate Beta(2, 4) draws using a uniform proposal.\n    pass",
      tests: [
        { name: "Return samples in the support", code: "samples, rate = sample_beta_rejection(1000, 11)\nassert samples.shape == (1000,) and np.all((samples > 0) & (samples < 1))\nassert 0 < rate <= 1" },
        { name: "Match the Beta(2,4) mean and acceptance rate", code: "samples, rate = sample_beta_rejection(5000, 23)\nassert abs(samples.mean() - 1/3) < 0.02\nassert abs(rate - 64/135) < 0.04" },
        { name: "Repeat exactly with a seed and reject invalid n", code: "a, _ = sample_beta_rejection(20, 5)\nb, _ = sample_beta_rejection(20, 5)\nassert np.array_equal(a, b)\ntry:\n    sample_beta_rejection(-1, 5)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Build a negative-binomial sampler from uniforms",
      brief: "Generate the number of failures before a fixed number of successes by transforming uniform draws into geometric waiting times. Make the outcome convention explicit.",
      requirements: ["Return a 1D integer array of failure counts before `n_successes`.", "Use the inverse geometric CDF on uniforms from a local seeded Generator.", "Validate positive success and sample counts and probability in (0,1]."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef negative_binomial_from_uniform(n_successes, probability, n_samples, seed):\n    # Return failures before n_successes Bernoulli successes.\n    pass",
      tests: [
        { name: "Return nonnegative failure counts", code: "values = negative_binomial_from_uniform(4, .25, 1000, 7)\nassert values.shape == (1000,) and np.all(values >= 0)" },
        { name: "Match the negative-binomial expectation", code: "values = negative_binomial_from_uniform(5, .2, 20000, 13)\nassert abs(values.mean() - 20) < 0.5" },
        { name: "Handle certainty and reject invalid parameters", code: "assert np.array_equal(negative_binomial_from_uniform(3, 1, 5, 1), np.zeros(5, dtype=int))\nfor args in ((0, .5, 10, 1), (2, 0, 10, 1), (2, .5, 0, 1)):\n    try:\n        negative_binomial_from_uniform(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Generate Cauchy samples by inverse transform",
      brief: "Use the Cauchy quantile transformation to turn uniform draws into heavy-tailed observations. Compare robust quantiles rather than relying on a sample mean that does not estimate a finite population mean.",
      requirements: ["Return `n` seeded draws using `tan(pi * (U - 0.5))`.", "Use a local `np.random.default_rng(seed)`.", "Reject non-positive sample counts."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef cauchy_from_uniform(n, seed):\n    # Return standard Cauchy draws using the inverse CDF.\n    pass",
      tests: [
        { name: "Return the requested number of heavy-tailed draws", code: "values = cauchy_from_uniform(10000, 4)\nassert values.shape == (10000,) and np.isfinite(values).all()" },
        { name: "Recover the centered median and heavy tails", code: "values = cauchy_from_uniform(50000, 12)\nassert abs(np.median(values)) < 0.03 and np.quantile(values, .99) > 10" },
        { name: "Repeat exactly and reject invalid counts", code: "assert np.array_equal(cauchy_from_uniform(10, 1), cauchy_from_uniform(10, 1))\ntry:\n    cauchy_from_uniform(0, 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Generate normal values by rejection",
      brief: "Use an exponential proposal for the positive half of a standard normal, then assign an independent random sign. Return the empirical acceptance rate as a diagnostic.",
      requirements: ["Return `(samples, acceptance_rate)` with exactly `n` standard-normal samples.", "Use the exponential proposal and accept with `exp(-(y-1)**2/2)`.", "Use a seeded local Generator and reject non-positive sample counts."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef standard_normal_rejection(n, seed):\n    # Sample a standard normal using an exponential proposal.\n    pass",
      tests: [
        { name: "Return signed samples and a valid acceptance rate", code: "values, rate = standard_normal_rejection(1000, 2)\nassert values.shape == (1000,) and 0 < rate <= 1" },
        { name: "Match standard-normal moments and acceptance rate", code: "values, rate = standard_normal_rejection(5000, 9)\nassert abs(values.mean()) < 0.05 and abs(values.std() - 1) < 0.05\nassert abs(rate - np.sqrt(np.pi/(2*np.e))) < 0.04" },
        { name: "Repeat exactly and reject invalid counts", code: "a, _ = standard_normal_rejection(20, 4)\nb, _ = standard_normal_rejection(20, 4)\nassert np.array_equal(a, b)\ntry:\n    standard_normal_rejection(0, 4)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Sample a Gamma variable conditional on exceeding five",
      brief: "Use a shifted exponential proposal and rejection to sample Gamma(2,1) conditional on X>5. This is a rare-event conditional model, not an ordinary unconditional Gamma sample.",
      requirements: ["Return exactly `n` accepted values and the proposal acceptance rate.", "Draw `y=5+Exponential(scale=2)` and accept with `(y/5)*exp(-(y-5)/2)`.", "Use a seeded local Generator and reject non-positive counts."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef conditional_gamma_samples(n, seed):\n    # Sample Gamma(2,1) conditional on X > 5 by rejection.\n    pass",
      tests: [
        { name: "Keep every accepted draw in the conditional support", code: "values, rate = conditional_gamma_samples(1000, 6)\nassert values.shape == (1000,) and np.all(values > 5) and 0 < rate <= 1" },
        { name: "Match the conditional mean and acceptance rate", code: "values, rate = conditional_gamma_samples(5000, 17)\nassert abs(values.mean() - 37/6) < 0.08\nassert abs(rate - .6) < 0.04" },
        { name: "Repeat exactly and reject invalid counts", code: "a, _ = conditional_gamma_samples(20, 2)\nb, _ = conditional_gamma_samples(20, 2)\nassert np.array_equal(a, b)\ntry:\n    conditional_gamma_samples(-1, 2)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Estimate an integral by Monte Carlo",
      brief: "Estimate the integral of a vectorized function by averaging uniform draws over an interval. Return the Monte Carlo standard error so the estimate's simulation uncertainty is visible.",
      requirements: ["Return `(estimate, standard_error)` as Python floats.", "Use a local seeded Generator and the sample standard deviation of function evaluations.", "Validate finite bounds, at least two samples, and a vectorized finite function result."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef monte_carlo_integral(function, lower, upper, n_samples, seed):\n    # Estimate an integral and its Monte Carlo standard error.\n    pass",
      tests: [
        { name: "Estimate a polynomial integral", code: "estimate, error = monte_carlo_integral(lambda x: x*x, 0, 1, 100000, 7)\nassert abs(estimate - 1/3) < 4*error and error > 0" },
        { name: "Respect interval width and reversed bounds", code: "forward, _ = monte_carlo_integral(lambda x: np.ones_like(x), 2, 5, 1000, 1)\nbackward, _ = monte_carlo_integral(lambda x: np.ones_like(x), 5, 2, 1000, 1)\nassert forward == 3 and backward == -3" },
        { name: "Be reproducible and validate sample count", code: "a = monte_carlo_integral(lambda x: x, 0, 1, 100, 8)\nb = monte_carlo_integral(lambda x: x, 0, 1, 100, 8)\nassert a == b\nfor n in (0, 1):\n    try:\n        monte_carlo_integral(lambda x: x, 0, 1, n, 8)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-sampling": [
    {
      title: "Compare sample-mean spread with theory",
      brief: "Simulate independent samples from a known population and return one mean per sample. Use the repeated estimates to check the standard-error formula.",
      requirements: ["Return a 1D NumPy array with one mean per simulated sample.", "Use a local seeded Generator and accept positive sample and replicate counts.", "Allow the population mean and standard deviation to be specified."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef simulate_sample_means(mean, standard_deviation, sample_size, repetitions, seed):\n    # Return means from repeated independent normal samples.\n    pass",
      tests: [
        { name: "Return the requested number of sample means", code: "assert simulate_sample_means(3, 2, 20, 500, 7).shape == (500,)" },
        { name: "Match the population mean and standard error", code: "means = simulate_sample_means(5, 4, 25, 20000, 3)\nassert abs(means.mean() - 5) < 0.08\nassert abs(means.std(ddof=1) - 0.8) < 0.03" },
        { name: "Reject invalid simulation dimensions", code: "for args in ((0, 1, 0, 10, 1), (0, -1, 2, 10, 1), (0, 1, 2, 0, 1)):\n    try:\n        simulate_sample_means(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-hypothesis": [
    {
      title: "Adjust p-values with Holm's method",
      brief: "Control the family-wise error rate when several hypotheses are tested. Implement Holm's step-down adjustment and return adjusted p-values in the original input order.",
      requirements: ["Accept a non-empty one-dimensional sequence of p-values in [0,1].", "Sort p-values, multiply by the number of remaining tests, enforce monotonicity, and cap at one.", "Return a NumPy array aligned with the original order."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef holm_adjust(p_values):\n    # Return Holm-adjusted p-values in their original order.\n    pass",
      tests: [
        { name: "Adjust and preserve the original order", code: "assert np.allclose(holm_adjust([0.01, 0.04, 0.03]), [0.03, 0.06, 0.06])" },
        { name: "Keep adjusted values bounded and monotone by rank", code: "adjusted = holm_adjust([0.8, 0.001, 0.04, 0.2])\nassert np.all((adjusted >= [0.8, 0.001, 0.04, 0.2]) & (adjusted <= 1))\nassert np.allclose(adjusted, [0.8, 0.004, 0.12, 0.4])" },
        { name: "Reject invalid p-values", code: "for values in ([], [0.1, 1.1], [float('nan')]):\n    try:\n        holm_adjust(values)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-comparisons": [
    {
      title: "Analyze a paired treatment change",
      brief: "For matched before-and-after observations, compute within-subject changes and run a paired t test. Pairing is part of the design and must be preserved.",
      requirements: ["Return the mean change (after minus before), t statistic, and two-sided p-value.", "Use `scipy.stats.ttest_rel` and preserve the supplied pairing.", "Require equal-length, finite 1D groups with at least two pairs."],
      packages: ["numpy", "scipy"],
      starter: "import numpy as np\nfrom scipy.stats import ttest_rel\n\ndef paired_change_report(before, after):\n    # Return paired mean change, t statistic, and p-value.\n    pass",
      tests: [
        { name: "Compute within-pair changes", code: "r = paired_change_report([10, 12, 14, 16], [11, 14, 15, 19])\nassert r['mean_change'] == 1.75 and r['t_statistic'] > 0" },
        { name: "Detect a consistent change", code: "r = paired_change_report([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])\nassert r['mean_change'] == 2 and r['p_value'] < 0.01" },
        { name: "Reject broken pairing", code: "for before, after in (([1], [2]), ([1, 2], [2]), ([1, float('nan')], [2, 3])):\n    try:\n        paired_change_report(before, after)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-categorical": [
    {
      title: "Calculate a Wilson interval for a proportion",
      brief: "Implement the Wilson score interval for a binomial proportion. Unlike the basic Wald interval, it remains inside [0,1] and behaves sensibly when the observed count is near a boundary.",
      requirements: ["Return `(lower, upper)` floats for integer successes and positive integer trials.", "Use the two-sided normal critical value for the requested confidence.", "Validate successes, trials, and confidence."],
      packages: ["numpy", "scipy"],
      starter: "from scipy.stats import norm\n\ndef wilson_interval(successes, trials, confidence=0.95):\n    # Return a two-sided Wilson score interval for a proportion.\n    pass",
      tests: [
        { name: "Contain the observed proportion", code: "lo, hi = wilson_interval(12, 20)\nassert lo < 0.6 < hi" },
        { name: "Stay within bounds at zero and all successes", code: "lo0, hi0 = wilson_interval(0, 10)\nlo1, hi1 = wilson_interval(10, 10)\nassert 0 <= lo0 < hi0 < 1 and 0 < lo1 < hi1 <= 1" },
        { name: "Reject invalid counts and confidence", code: "for args in ((-1, 10, .95), (11, 10, .95), (1, 0, .95), (1, 10, 1)):\n    try:\n        wilson_interval(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-design": [
    {
      title: "Randomize balanced treatment groups",
      brief: "Create a reproducible balanced assignment for independent experimental units. Randomization preserves the units and group sizes while avoiding a predictable assignment order.",
      requirements: ["Accept a positive even number of units and a seed.", "Return a NumPy integer vector with equal counts of 0 and 1.", "Use a local Generator and preserve original unit order in the returned assignment."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef balanced_assignment(n_units, seed):\n    # Return a seeded, balanced 0/1 assignment vector.\n    pass",
      tests: [
        { name: "Allocate every unit exactly once", code: "assignment = balanced_assignment(40, 5)\nassert assignment.shape == (40,) and np.count_nonzero(assignment == 0) == 20 and np.count_nonzero(assignment == 1) == 20" },
        { name: "Repeat exactly with a seed", code: "assert np.array_equal(balanced_assignment(20, 7), balanced_assignment(20, 7))" },
        { name: "Reject odd or invalid sample sizes", code: "for n in (0, -4, 5):\n    try:\n        balanced_assignment(n, 1)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "stats-inference": [
    {
      title: "Compare two means with a Welch confidence interval",
      brief: "Estimate the difference in population means without assuming equal group variances. Return a two-sided Welch t interval for mean(A) − mean(B).",
      requirements: ["Use sample variances and the Welch–Satterthwaite degrees of freedom.", "Return lower and upper bounds as floats.", "Reject groups with fewer than two finite observations or confidence outside (0, 1)."],
      packages: ["numpy", "scipy"],
      starter: "import numpy as np\nfrom scipy.stats import t\n\ndef welch_mean_difference_interval(group_a, group_b, confidence=0.95):\n    # Return a Welch t confidence interval for mean(A) - mean(B).\n    pass",
      tests: [
        { name: "Contain the observed difference", code: "a, b = [2, 4, 5, 6], [1, 2, 3, 5]\nlower, upper = welch_mean_difference_interval(a, b)\ndifference = np.mean(a) - np.mean(b)\nassert lower <= difference <= upper and lower < upper" },
        { name: "Shift the interval with the group means", code: "a, b = [3, 4, 5, 6], [1, 2, 3, 4]\nlower, upper = welch_mean_difference_interval(a, b, 0.9)\nassert lower < 2 < upper" },
        { name: "Reject undersized or non-finite samples", code: "for a, b, confidence in (([1], [1, 2], 0.95), ([1, float('inf')], [2, 3], 0.95), ([1, 2], [2, 3], 1)):\n    try:\n        welch_mean_difference_interval(a, b, confidence)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  calculus: [
    {
      title: "Find a root by bisection",
      brief: "Implement a bracketed root finder. Unlike Newton's method, bisection does not need a derivative; a sign change on a continuous interval guarantees that a root is enclosed.",
      requirements: ["Return an endpoint if it is already a root; otherwise require finite endpoint values with opposite signs.", "Halve the interval until its width is at most the positive tolerance.", "Raise `ValueError` for an invalid bracket or tolerance and `RuntimeError` if the iteration limit is reached."],
      starter: "def bisect_root(function, lower, upper, tolerance=1e-8, max_iterations=100):\n    # Return a root estimate while preserving a sign-changing bracket.\n    pass",
      tests: [
        { name: "Converge on a bracketed nonlinear root", code: "import math\nroot = bisect_root(lambda x: math.cos(x) - x, 0, 1, 1e-10)\nassert abs(root - 0.7390851332) < 1e-9" },
        { name: "Return an exact endpoint root", code: "assert bisect_root(lambda x: x*x, 0, 2) == 0" },
        { name: "Reject invalid brackets and tolerances", code: "for args in ((lambda x: x*x + 1, -1, 1, 1e-8, 100), (lambda x: x, 0, 1, 0, 100)):\n    try:\n        bisect_root(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Integrate unevenly spaced measurements",
      brief: "Estimate accumulated quantity from sampled x-y measurements using the trapezoidal rule. This is different from integrating a callable function with adaptive quadrature.",
      requirements: ["Use the actual, possibly nonuniform x spacing.", "Require matching one-dimensional arrays with at least two finite samples.", "Require strictly increasing x values and return a Python float."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef integrate_samples(x, y):\n    # Integrate sampled y values over their x coordinates.\n    pass",
      tests: [
        { name: "Integrate a line on a nonuniform grid", code: "assert np.isclose(integrate_samples([0, 1, 3], [0, 1, 3]), 4.5)" },
        { name: "Respect the measured interval width", code: "assert np.isclose(integrate_samples([0, 2, 5], [2, 2, 2]), 10)" },
        { name: "Reject invalid coordinates", code: "for x, y in (([0, 2, 1], [1, 2, 3]), ([0, 1], [1]), ([0, float('nan')], [1, 2])):\n    try:\n        integrate_samples(x, y)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Find a root with Newton's method",
      brief: "Implement an iterative root finder using a function and its derivative. Return when the residual is small, and report a zero derivative or failure to converge.",
      requirements: ["Update with `x_next = x - f(x) / f_prime(x)`.", "Accept tolerance and iteration limit as arguments.", "Raise `ValueError` for non-positive settings or a zero derivative, and `RuntimeError` if it does not converge."],
      starter: "def newton_root(function, derivative, initial, tolerance=1e-10, max_iterations=50):\n    # Return a root estimate using Newton's method.\n    pass",
      tests: [
        { name: "Converge to a square root", code: "import math\nroot = newton_root(lambda x: x*x - 2, lambda x: 2*x, 1.0)\nassert abs(root - math.sqrt(2)) < 1e-9" },
        { name: "Handle a different starting value and root", code: "root = newton_root(lambda x: x**3 - 8, lambda x: 3*x*x, 3.0)\nassert abs(root - 2) < 1e-9" },
        { name: "Reject invalid steps and report non-convergence", code: "try:\n    newton_root(lambda x: x*x + 1, lambda x: 2*x, 0.0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError for zero derivative')\ntry:\n    newton_root(lambda x: x - 1, lambda x: 1, 0, tolerance=0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError for invalid tolerance')\ntry:\n    newton_root(lambda x: x*x - 2, lambda x: 2*x, 10, max_iterations=1)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError('Expected RuntimeError when iterations are exhausted')" }
      ]
    }
  ],
  quadrature: [
    {
      title: "Compare composite quadrature rules",
      brief: "Implement left-rectangle, right-rectangle, midpoint, and trapezoid rules on one uniform grid. Comparing their errors reveals why some methods converge faster than others.",
      requirements: ["Accept a vectorized function, finite increasing bounds, and a positive integer interval count.", "Return a dictionary with `left`, `right`, `midpoint`, and `trapezoid` estimates as floats.", "Use the same interval width for all four rules."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef composite_quadrature(function, lower, upper, intervals):\n    # Return estimates from four composite integration rules.\n    pass",
      tests: [
        { name: "Approximate a polynomial integral", code: "result = composite_quadrature(lambda x: x**2, 0, 1, 100)\nassert abs(result['midpoint'] - 1/3) < 1e-4\nassert abs(result['trapezoid'] - 1/3) < 1e-4" },
        { name: "Compare convergence for a smooth function", code: "exact = np.e - 1\nresult = composite_quadrature(np.exp, 0, 1, 20)\nassert result['left'] < exact < result['right']\nassert abs(result['midpoint'] - exact) < abs(result['left'] - exact)\nassert abs(result['trapezoid'] - exact) < abs(result['left'] - exact)" },
        { name: "Reject invalid interval counts", code: "for intervals in (0, -2, 2.5):\n    try:\n        composite_quadrature(lambda x: x, 0, 1, intervals)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Integrate over a curved two-dimensional region",
      brief: "Approximate a double integral over a region whose vertical limits depend on x. This extends midpoint quadrature from intervals to a domain such as a triangle.",
      requirements: ["Use midpoint samples in x and y; accept vectorized lower- and upper-bound functions.", "Return a Python float and preserve the local y-strip width at each x sample.", "Reject invalid bounds, non-positive grid sizes, or non-finite samples."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef midpoint_double_integral(function, x_bounds, y_lower, y_upper, nx, ny):\n    # Integrate over y_lower(x) <= y <= y_upper(x).\n    pass",
      tests: [
        { name: "Recover the area of a triangle", code: "area = midpoint_double_integral(lambda x, y: np.ones_like(x + y), (0, 1), lambda x: 0*x, lambda x: x, 40, 20)\nassert abs(area - 0.5) < 1e-12" },
        { name: "Integrate over a rectangle", code: "value = midpoint_double_integral(lambda x, y: x + y, (0, 2), lambda x: 0*x, lambda x: 3 + 0*x, 80, 60)\nassert abs(value - 15) < 1e-10" },
        { name: "Reject invalid grid dimensions", code: "try:\n    midpoint_double_integral(lambda x, y: x*y, (0, 1), lambda x: 0*x, lambda x: x, 0, 10)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Measure a surface of revolution",
      brief: "Rotate y=f(x) around the x-axis. Integrate πf² for enclosed volume and 2π|f|√(1+f′²) for surface area.",
      requirements: ["Use adaptive `scipy.integrate.quad` for both formulas.", "Accept the radius function and its derivative as callables; return `(volume, surface_area)` as floats.", "Handle negative function values as radii by using their absolute value for area."],
      packages: ["scipy"],
      starter: "from scipy.integrate import quad\n\ndef revolution_measures(function, derivative, lower, upper):\n    # Return the volume and lateral area after rotation about the x-axis.\n    pass",
      tests: [
        { name: "Compute measures for a cylinder", code: "import math\nvolume, area = revolution_measures(lambda x: 1.0, lambda x: 0.0, 0, 2)\nassert abs(volume - 2*math.pi) < 1e-10\nassert abs(area - 4*math.pi) < 1e-10" },
        { name: "Treat negative height as a positive radius", code: "import math\n_, area = revolution_measures(lambda x: -2.0, lambda x: 0.0, 0, 3)\nassert abs(area - 12*math.pi) < 1e-10" },
        { name: "Return scalar measurements", code: "result = revolution_measures(lambda x: x, lambda x: 1.0, 0, 1)\nassert len(result) == 2 and all(isinstance(value, float) for value in result)" }
      ]
    },
    {
      title: "Integrate a parameterized function family",
      brief: "Evaluate a family of definite integrals whose integrand depends on a parameter. This makes the parameter's effect on the accumulated quantity explicit.",
      requirements: ["Accept a scalar function `function(x, parameter)` and a one-dimensional sequence of finite parameter values.", "Use adaptive quadrature for each parameter and return a NumPy array in the same order.", "Reject invalid bounds or parameter values."],
      packages: ["numpy", "scipy"],
      starter: "import numpy as np\nfrom scipy.integrate import quad\n\ndef integrate_parameter_family(function, lower, upper, parameters):\n    # Return one definite integral for each parameter.\n    pass",
      tests: [
        { name: "Evaluate a family with a known exact integral", code: "parameters = np.array([1.0, 2.0, 4.0])\nvalues = integrate_parameter_family(lambda x, a: a*x**a, 0, 1, parameters)\nassert np.allclose(values, parameters/(parameters+1), atol=1e-10)" },
        { name: "Preserve the parameter order and result shape", code: "values = integrate_parameter_family(lambda x, a: a*x, 0, 2, [3, 1, 2])\nassert values.shape == (3,) and np.allclose(values, [6, 2, 4])" },
        { name: "Reject non-finite parameters", code: "try:\n    integrate_parameter_family(lambda x, a: x+a, 0, 1, [1, float('nan')])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "linear-algebra": [
    {
      title: "Fit a calibration line with least squares",
      brief: "Estimate slope and intercept from noisy calibration measurements, then return the residual sum of squares as a diagnostic.",
      requirements: ["Use `numpy.linalg.lstsq` with an explicit intercept column.", "Return `(slope, intercept, residual_sum_of_squares)` as Python floats.", "Reject mismatched, non-finite, or rank-deficient inputs."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef fit_calibration_line(x, y):\n    # Return slope, intercept, and residual sum of squares.\n    pass",
      tests: [
        { name: "Recover an exact calibration relationship", code: "slope, intercept, rss = fit_calibration_line([0, 1, 2, 3], [1, 3, 5, 7])\nassert np.allclose([slope, intercept, rss], [2, 1, 0], atol=1e-10)" },
        { name: "Report residual error for noisy measurements", code: "slope, intercept, rss = fit_calibration_line([0, 1, 2], [1, 2, 4])\nassert np.isclose(slope, 1.5) and np.isclose(intercept, 5/6)\nassert rss > 0" },
        { name: "Reject a rank-deficient fit", code: "try:\n    fit_calibration_line([2, 2, 2], [1, 2, 3])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" },
        { name: "Reject mismatched and non-finite inputs", code: "for x, y in (([0, 1], [1]), ([0, 1], [1, float('nan')])):\n    try:\n        fit_calibration_line(x, y)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Project a vector onto a subspace",
      brief: "Use least squares to find the point in the span of basis columns closest to a vector. Return both the projection and the orthogonal residual.",
      requirements: ["Use `numpy.linalg.lstsq`; do not form a matrix inverse.", "Return projection and residual as one-dimensional arrays.", "Validate compatible finite dimensions."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef project_onto_span(basis, vector):\n    # Return the projection and residual vector.\n    pass",
      tests: [
        { name: "Leave vectors already in the span unchanged", code: "basis = [[1, 0], [0, 1], [1, 1]]\nprojection, residual = project_onto_span(basis, [2, 3, 5])\nassert np.allclose(projection, [2, 3, 5]) and np.allclose(residual, 0)" },
        { name: "Make the residual orthogonal to the basis", code: "basis = np.array([[1, 0], [0, 1], [1, 1]], dtype=float)\nvector = np.array([2, 3, 9], dtype=float)\nprojection, residual = project_onto_span(basis, vector)\nassert np.allclose(projection + residual, vector)\nassert np.allclose(basis.T @ residual, 0, atol=1e-10)" },
        { name: "Reject incompatible dimensions", code: "for basis, vector in (([[1, 0], [0, 1]], [1, 2, 3]), ([[1], [float('inf')]], [1, 2])):\n    try:\n        project_onto_span(basis, vector)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Transform points with homogeneous coordinates",
      brief: "Represent rotation, scaling, and translation in one homogeneous transformation matrix. Appending a final coordinate of one turns translation into matrix multiplication.",
      requirements: ["Accept an N×D point array and a (D+1)×(D+1) homogeneous matrix.", "Append a column of ones, apply the matrix, and return the transformed N×D points.", "Validate dimensions, finite values, and the homogeneous final row."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef transform_points(points, transform):\n    # Apply a homogeneous (D+1)×(D+1) matrix to row-wise points.\n    pass",
      tests: [
        { name: "Rotate points and translate them", code: "transform = np.array([[0, -1, 2], [1, 0, 3], [0, 0, 1]], dtype=float)\nresult = transform_points([[1, 0], [0, 1]], transform)\nassert np.allclose(result, [[2, 4], [1, 3]])" },
        { name: "Support three-dimensional scaling and translation", code: "transform = np.diag([2, 3, 4, 1]).astype(float)\ntransform[2, 3] = 1\nresult = transform_points([[1, 2, 3]], transform)\nassert np.allclose(result, [[2, 6, 13]])" },
        { name: "Reject malformed homogeneous matrices", code: "for matrix in (np.eye(2), [[1, 0, 1], [0, 1, 0], [1, 0, 1]]):\n    try:\n        transform_points([[1, 2]], matrix)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Project and reflect across a plane",
      brief: "Use the normal-vector equation n·x=d to project points onto a plane and reflect them across it. The same geometry works in any dimension.",
      requirements: ["Return `(projection, reflection)` arrays with the same shape as the N×D input.", "Support non-unit normals and nonzero offsets.", "Reject a zero normal, incompatible dimensions, or non-finite values."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef project_and_reflect(points, normal, offset):\n    # Return projections and reflections across normal·x = offset.\n    pass",
      tests: [
        { name: "Project and reflect across a shifted plane", code: "projection, reflection = project_and_reflect([[1, 2, 5]], [0, 0, 2], 4)\nassert np.allclose(projection, [[1, 2, 2]])\nassert np.allclose(reflection, [[1, 2, -1]])" },
        { name: "Leave points on the plane unchanged", code: "points = np.array([[2, 3, 4], [-1, 0, 4]], dtype=float)\nprojection, reflection = project_and_reflect(points, [0, 0, 1], 4)\nassert np.allclose(projection, points) and np.allclose(reflection, points)" },
        { name: "Reject a zero normal", code: "try:\n    project_and_reflect([[1, 2]], [0, 0], 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Build a rotation about any 3D axis",
      brief: "Construct a rotation matrix with Rodrigues' formula. Normalize the axis first; the result should preserve lengths and leave the rotation axis fixed.",
      requirements: ["Accept a finite nonzero 3-vector and an angle in radians.", "Return a 3×3 proper rotation matrix using Rodrigues' formula.", "Reject malformed or zero-length axes."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef rotation_about_axis(axis, angle):\n    # Return a 3D rotation matrix using Rodrigues' formula.\n    pass",
      tests: [
        { name: "Rotate around the z-axis", code: "rotation = rotation_about_axis([0, 0, 5], np.pi/2)\nassert np.allclose(rotation @ [1, 0, 0], [0, 1, 0], atol=1e-12)" },
        { name: "Preserve lengths and orientation", code: "rotation = rotation_about_axis([1, 2, 3], 0.73)\nassert np.allclose(rotation.T @ rotation, np.eye(3), atol=1e-12)\nassert abs(np.linalg.det(rotation) - 1) < 1e-12" },
        { name: "Reject a zero axis", code: "try:\n    rotation_about_axis([0, 0, 0], 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "plotting-workflows": [
    {
      title: "Compute the Frenet frame of a parametric curve",
      brief: "Sample a planar or spatial curve and compute its unit tangent, principal normal, curvature, and approximate arc length. The Frenet frame separates motion along the path from bending across it.",
      requirements: ["Evaluate position, first derivative, and second derivative at evenly spaced parameter values.", "Return `(points, unit_tangents, unit_normals, curvature, length)` with one row per sample.", "Reject inconsistent dimensions, non-finite values, zero speed, zero curvature, or fewer than two samples."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef curve_geometry(position, derivative, second_derivative, start, end, samples):\n    # Return points, unit tangents, unit normals, curvature, and arc length.\n    pass",
      tests: [
        { name: "Recover the frame and length of a circle", code: "points, tangents, normals, curvature, length = curve_geometry(lambda t: [np.cos(t), np.sin(t)], lambda t: [-np.sin(t), np.cos(t)], lambda t: [-np.cos(t), -np.sin(t)], 0, 2*np.pi, 2001)\nassert points.shape == tangents.shape == normals.shape == (2001, 2)\nassert np.allclose(tangents[0], [0, 1]) and np.allclose(normals[0], [-1, 0])\nassert np.allclose(curvature, 1) and abs(length - 2*np.pi) < 1e-5" },
        { name: "Support a spatial helix", code: "points, tangents, normals, curvature, length = curve_geometry(lambda t: [np.cos(t), np.sin(t), t], lambda t: [-np.sin(t), np.cos(t), 1], lambda t: [-np.cos(t), -np.sin(t), 0], 0, 1, 101)\nassert points.shape == tangents.shape == normals.shape == (101, 3)\nassert np.allclose(np.linalg.norm(tangents, axis=1), 1)\nassert np.allclose(curvature, 0.5) and length > 1" },
        { name: "Reject too few samples", code: "try:\n    curve_geometry(lambda t: [t, t], lambda t: [1, 1], lambda t: [0, 0], 0, 1, 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Plot a two-dimensional direction field",
      brief: "Draw vector arrows for an autonomous two-dimensional system. Overlaying trajectories on a direction field makes equilibria, rotation, and stability easier to interpret.",
      requirements: ["Sample a vectorized field returning horizontal and vertical component arrays.", "Render arrows with Matplotlib `quiver`, label both state axes, and return the Axes.", "Reject invalid bounds, grid sizes, or mismatched/non-finite field arrays."],
      packages: ["numpy", "matplotlib"],
      starter: "import numpy as np\nimport matplotlib.pyplot as plt\n\ndef plot_direction_field(field, x_bounds, y_bounds, grid_size=15):\n    # Draw a quiver plot for a two-dimensional vector field.\n    pass",
      tests: [
        { name: "Render a rotational direction field", code: "ax = plot_direction_field(lambda X, Y: (-Y, X), (-2, 2), (-2, 2), 9)\nassert len(ax.collections) == 1\nassert ax.get_xlabel() == 'x' and ax.get_ylabel() == 'y'" },
        { name: "Render a different field", code: "ax = plot_direction_field(lambda X, Y: (np.ones_like(X), -Y), (0, 1), (-1, 1), 5)\nassert len(ax.collections) == 1" },
        { name: "Reject an invalid grid size", code: "try:\n    plot_direction_field(lambda X, Y: (X, Y), (0, 1), (0, 1), 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Compare a multivariable surface and contour plot",
      brief: "For a scalar function z=f(x,y), draw a 3D surface and its 2D contour map on matching grids. Contours encode equal function values and make level sets visible.",
      requirements: ["Evaluate a vectorized scalar function on a rectangular mesh.", "Return a Figure and two Axes: a filled contour plot and a 3D surface, both labeled.", "Reject invalid grids or output arrays with the wrong shape or non-finite values."],
      packages: ["numpy", "matplotlib"],
      starter: "import numpy as np\nimport matplotlib.pyplot as plt\n\ndef plot_surface_and_contours(function, x_bounds, y_bounds, resolution=40):\n    # Render matching contour and 3D surface plots of z=f(x,y).\n    pass",
      tests: [
        { name: "Render matching quadratic views", code: "fig, (contour_ax, surface_ax) = plot_surface_and_contours(lambda X, Y: X**2 + Y**2, (-2, 2), (-2, 2), 20)\nassert len(fig.axes) == 2 and len(contour_ax.collections) > 0\nassert surface_ax.name == '3d' and len(surface_ax.collections) > 0" },
        { name: "Label both coordinate views", code: "fig, (contour_ax, surface_ax) = plot_surface_and_contours(lambda X, Y: X*Y, (-1, 1), (-1, 1), 10)\nassert contour_ax.get_xlabel() == 'x' and contour_ax.get_ylabel() == 'y'\nassert surface_ax.get_zlabel() == 'f(x, y)'" },
        { name: "Reject insufficient resolution", code: "try:\n    plot_surface_and_contours(lambda X, Y: X+Y, (0, 1), (0, 1), 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Render a parameterized surface",
      brief: "Create a 3D mesh from a surface parameterization r(u,v)=(x,y,z). For a cylinder, the surface must wrap around without collapsing the coordinate grids.",
      requirements: ["Build a mesh from 1D u and v arrays and evaluate a vectorized surface function.", "Return a Matplotlib `(figure, axes)` pair with a rendered surface and labeled x, y, and z axes.", "Reject parameter arrays with fewer than two finite values or surface coordinates with inconsistent shapes."],
      packages: ["numpy", "matplotlib"],
      starter: "import numpy as np\nimport matplotlib.pyplot as plt\n\ndef plot_parameterized_surface(u_values, v_values, surface):\n    # Render a vectorized (x, y, z) parameterization.\n    pass",
      tests: [
        { name: "Render a cylindrical surface", code: "u = np.linspace(0, 2, 8)\nv = np.linspace(0, 2*np.pi, 16)\nfig, ax = plot_parameterized_surface(u, v, lambda U, V: (np.cos(V), np.sin(V), U))\nassert ax.name == '3d' and len(ax.collections) > 0\nassert (ax.get_xlabel(), ax.get_ylabel(), ax.get_zlabel()) == ('x', 'y', 'z')" },
        { name: "Support a different parameterization", code: "fig, ax = plot_parameterized_surface([0, 1, 2], [0, 1, 2], lambda U, V: (U, V, U*V))\nassert len(ax.collections) > 0" },
        { name: "Reject undersampled parameters", code: "try:\n    plot_parameterized_surface([0], [0, 1], lambda U, V: (U, V, U*V))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Find polygon area with Green's theorem",
      brief: "Compute the area enclosed by a polygon using Green's theorem in its shoelace form. The signed sum changes orientation when the vertices are reversed, while geometric area stays positive.",
      requirements: ["Accept at least three finite 2D vertices; close the polygon implicitly.", "Return a non-negative Python float and accept either clockwise or counterclockwise order.", "Allow an optional repeated closing vertex without changing the result."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef polygon_area(vertices):\n    # Return the polygon's area using the shoelace formula.\n    pass",
      tests: [
        { name: "Measure a rectangle", code: "assert polygon_area([[0, 0], [4, 0], [4, 3], [0, 3]]) == 12.0" },
        { name: "Handle reversed and explicitly closed vertices", code: "vertices = [[0, 0], [2, 0], [2, 1], [0, 1]]\nassert polygon_area(vertices[::-1]) == 2.0\nassert polygon_area(vertices + [vertices[0]]) == 2.0" },
        { name: "Reject too few or non-finite vertices", code: "for vertices in ([[0, 0], [1, 1]], [[0, 0], [1, 1], [float('nan'), 0]]):\n    try:\n        polygon_area(vertices)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "ode-modeling": [
    {
      title: "Implement an explicit Euler solver",
      brief: "Advance a vector-valued initial-value problem with the explicit Euler update. This simple method makes the time-step error visible and provides a baseline for adaptive solvers.",
      requirements: ["Accept a right-hand side `rhs(t, state)`, a scalar or 1D initial state, and strictly increasing time samples.", "Use the actual step between each adjacent pair and return one state per time with shape `(len(times), state_size)`.", "Reject invalid times or a derivative whose shape does not match the state."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef euler_integrate(rhs, initial, times):\n    # Return explicit Euler states at the supplied time points.\n    pass",
      tests: [
        { name: "Show first-order convergence for exponential decay", code: "coarse_t = np.linspace(0, 1, 11)\nfine_t = np.linspace(0, 1, 101)\ncoarse = euler_integrate(lambda t, y: -y, [1], coarse_t)[-1, 0]\nfine = euler_integrate(lambda t, y: -y, [1], fine_t)[-1, 0]\nassert abs(fine - np.exp(-1)) < abs(coarse - np.exp(-1))" },
        { name: "Integrate a coupled system", code: "states = euler_integrate(lambda t, y: np.array([y[1], -y[0]]), [1, 0], [0, 0.1, 0.2])\nassert states.shape == (3, 2) and np.allclose(states[0], [1, 0])" },
        { name: "Accept a scalar initial condition", code: "states = euler_integrate(lambda t, y: -y, 1.0, [0, 0.1])\nassert states.shape == (2, 1) and states[0, 0] == 1" },
        { name: "Reject non-increasing time samples", code: "try:\n    euler_integrate(lambda t, y: -y, [1], [0, 1, 1])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Trace a vector field with an ODE solver",
      brief: "A flow line follows a vector field: at every point, its tangent equals the field value. Integrate the field to recover a streamline and check its geometric invariants.",
      requirements: ["Accept an autonomous field `field(state)`, an initial state, and requested times.", "Integrate with `scipy.integrate.solve_ivp` and return states with shape `(len(times), dimension)`.", "Raise a clear error if integration fails or the time grid is invalid."],
      packages: ["numpy", "scipy"],
      starter: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef trace_vector_field(field, initial, times):\n    # Return the flow line beginning at initial.\n    pass",
      tests: [
        { name: "Trace a rotational field", code: "times = np.linspace(0, np.pi/2, 31)\npath = trace_vector_field(lambda p: np.array([-p[1], p[0]]), [1, 0], times)\nassert path.shape == (31, 2)\nassert np.allclose(path[-1], [0, 1], atol=1e-6)" },
        { name: "Preserve the radius in a rotational field", code: "times = np.linspace(0, 5, 41)\npath = trace_vector_field(lambda p: np.array([-p[1], p[0]]), [2, 0], times)\nassert np.allclose(np.linalg.norm(path, axis=1), 2, atol=1e-6)" },
        { name: "Reject an invalid time grid", code: "try:\n    trace_vector_field(lambda p: -p, [1], [0, 1, 0.5])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  systems: [
    {
      title: "Solve a linear system from its modes",
      brief: "For u′=Au, use the eigenvalues and eigenvectors of A to construct the trajectory. The real parts of eigenvalues determine whether modes decay or grow.",
      requirements: ["Accept a real square matrix diagonalizable over the complex numbers, an initial state, and finite time samples.", "Return `(trajectory, eigenvalues)` with trajectory shape `(len(times), dimension)` and real values when imaginary parts are only roundoff.", "Reconstruct each state using the eigendecomposition and reject singular eigenvector matrices."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef linear_system_modes(matrix, initial, times):\n    # Return the state trajectory and eigenvalues of u' = A u.\n    pass",
      tests: [
        { name: "Match independent exponential modes", code: "times = np.array([0, 0.5, 1.0])\ntrajectory, eigenvalues = linear_system_modes([[-1, 0], [0, 2]], [3, 1], times)\nassert np.allclose(trajectory[:, 0], 3*np.exp(-times))\nassert np.allclose(trajectory[:, 1], np.exp(2*times))\nassert np.allclose(np.sort(eigenvalues), [-1, 2])" },
        { name: "Preserve the initial state", code: "trajectory, _ = linear_system_modes([[0, 1], [-1, 0]], [2, 3], [0, 0.1])\nassert np.allclose(trajectory[0], [2, 3])" },
        { name: "Reject incompatible inputs", code: "try:\n    linear_system_modes([[1, 0]], [1, 2], [0, 1])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  optimization: [
    {
      title: "Apply Newton's method to a nonlinear system",
      brief: "Solve F(x)=0 for a vector x by linearizing F with its Jacobian at each iterate. Each step solves J(x)Δx=−F(x), rather than using a scalar derivative.",
      requirements: ["Accept a vector function, a Jacobian function, an initial vector, positive tolerance, and a positive iteration limit.", "Use `numpy.linalg.solve` for each Newton step and stop when the residual norm is within tolerance.", "Raise `ValueError` for invalid inputs or singular Jacobians and `RuntimeError` if it does not converge."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef newton_system(function, jacobian, initial, tolerance=1e-10, max_iterations=50):\n    # Return a root of the vector equation function(x) = 0.\n    pass",
      tests: [
        { name: "Solve a coupled nonlinear system", code: "def f(x):\n    return np.array([x[0]**2 + x[1]**2 - 1, x[0] - x[1]])\ndef j(x):\n    return np.array([[2*x[0], 2*x[1]], [1, -1]])\nroot = newton_system(f, j, [0.8, 0.6])\nassert np.allclose(root, [1/np.sqrt(2), 1/np.sqrt(2)], atol=1e-8)" },
        { name: "Check residual on another system", code: "f = lambda x: np.array([x[0] + x[1] - 3, x[0] - x[1] - 1])\nj = lambda x: np.array([[1, 1], [1, -1]])\nroot = newton_system(f, j, [0, 0])\nassert np.allclose(root, [2, 1]) and np.linalg.norm(f(root)) < 1e-10" },
        { name: "Reject an invalid Jacobian", code: "try:\n    newton_system(lambda x: np.array([1.0, 1.0]), lambda x: np.zeros((2, 2)), [0, 0])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Classify a stationary point from its Hessian",
      brief: "At a stationary point, the Hessian's eigenvalues describe local curvature: all positive means a local minimum, all negative a maximum, and mixed signs a saddle.",
      requirements: ["Accept a finite symmetric square Hessian and a non-negative tolerance.", "Return `minimum`, `maximum`, `saddle`, or `degenerate` based on eigenvalues.", "Treat eigenvalues whose absolute value is at most tolerance as degenerate unless positive and negative curvature already proves a saddle."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef classify_stationary_point(hessian, tolerance=1e-10):\n    # Classify a critical point using the Hessian eigenvalues.\n    pass",
      tests: [
        { name: "Classify minimum and maximum curvature", code: "assert classify_stationary_point([[2, 0], [0, 3]]) == 'minimum'\nassert classify_stationary_point([[-2, 0], [0, -1]]) == 'maximum'" },
        { name: "Detect a saddle and a flat direction", code: "assert classify_stationary_point([[1, 0], [0, -1]]) == 'saddle'\nassert classify_stationary_point([[1, 0], [0, 0]]) == 'degenerate'" },
        { name: "Reject a nonsymmetric matrix", code: "try:\n    classify_stationary_point([[1, 2], [0, 1]])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Minimize with steepest descent",
      brief: "Follow the negative gradient and choose each step with an Armijo backtracking line search. The history makes it possible to verify that every accepted step decreases the objective.",
      requirements: ["Accept a scalar objective, gradient function, 1D initial point, positive tolerance, and positive iteration limit.", "Use the negative gradient direction with Armijo backtracking; stop when the gradient norm is within tolerance.", "Return `(minimizer, objective_history)` and raise `RuntimeError` if the method cannot converge."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef steepest_descent(objective, gradient, initial, tolerance=1e-8, max_iterations=1000):\n    # Minimize a smooth objective with gradient descent and backtracking.\n    pass",
      tests: [
        { name: "Converge on an anisotropic quadratic", code: "objective = lambda x: (x[0]-2)**2 + 3*(x[1]+1)**2\ngradient = lambda x: np.array([2*(x[0]-2), 6*(x[1]+1)])\npoint, history = steepest_descent(objective, gradient, [10, 8])\nassert np.allclose(point, [2, -1], atol=1e-6)\nassert history[-1] < history[0]" },
        { name: "Keep accepted objective values decreasing", code: "objective = lambda x: 0.5*(x@x)\ngradient = lambda x: x\npoint, history = steepest_descent(objective, gradient, [3, -4])\nassert np.all(np.diff(history) < 0) and np.linalg.norm(point) < 1e-6" },
        { name: "Reject an invalid tolerance", code: "try:\n    steepest_descent(lambda x: x@x, lambda x: 2*x, [1.0], tolerance=0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Solve a two-variable linear program",
      brief: "A bounded linear program reaches its optimum at a feasible vertex. Enumerate pairwise constraint intersections, discard infeasible points, and select the best objective value.",
      requirements: ["Minimize a two-component objective subject to rows `[a, b, limit]` representing `a*x + b*y <= limit`.", "Return `(best_point, objective_value)` and support any bounded feasible polygon.", "Reject malformed constraints and raise `ValueError` when the feasible set has no vertex."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef solve_2d_linear_program(objective, constraints):\n    # Minimize objective @ [x, y] over the specified half-planes.\n    pass",
      tests: [
        { name: "Find a constrained minimum", code: "point, value = solve_2d_linear_program([1, 2], [[1, 0, 4], [0, 1, 3], [-1, 0, 0], [0, -1, 0], [1, 1, 5]])\nassert np.allclose(point, [0, 0]) and abs(value) < 1e-12" },
        { name: "Find an optimum on a sloped boundary", code: "point, value = solve_2d_linear_program([-1, -1], [[1, 0, 3], [0, 1, 3], [-1, 0, 0], [0, -1, 0], [1, 1, 4]])\nassert abs(value + 4) < 1e-12 and abs(np.sum(point) - 4) < 1e-12" },
        { name: "Reject an infeasible region", code: "try:\n    solve_2d_linear_program([1, 1], [[1, 0, 0], [-1, 0, -1], [0, 1, 1], [0, -1, 0]])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Solve a quadratic program with equality constraints",
      brief: "Minimize ½xᵀHx+gᵀx subject to Ax=b by solving the Karush–Kuhn–Tucker block system. This gives an exact small-scale QP solver for a positive-definite Hessian.",
      requirements: ["Build and solve the KKT system for x and its Lagrange multipliers.", "Return `(x, objective_value)` as an array and float.", "Validate dimensions, symmetry, positive definiteness, and finite values."],
      packages: ["numpy"],
      starter: "import numpy as np\n\ndef solve_equality_qp(hessian, linear, constraints, targets):\n    # Solve a strictly convex quadratic program with equality constraints.\n    pass",
      tests: [
        { name: "Minimize distance subject to a sum constraint", code: "x, value = solve_equality_qp(2*np.eye(2), [0, 0], [[1, 1]], [1])\nassert np.allclose(x, [0.5, 0.5]) and abs(value - 0.5) < 1e-12" },
        { name: "Handle a shifted quadratic", code: "x, value = solve_equality_qp(2*np.eye(2), [-4, -2], [[1, 1]], [3])\nassert np.allclose(x, [2, 1]) and abs(value - (-5)) < 1e-12" },
        { name: "Reject a non-convex objective", code: "try:\n    solve_equality_qp([[1, 0], [0, -1]], [0, 0], [[1, 1]], [1])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    }
  ],
  "symbolic-calculus": [
    {
      title: "Solve a linear system exactly",
      brief: "Use SymPy to solve a nonsingular linear system without introducing floating-point approximations. Exact rational arithmetic keeps the algebraic result verifiable.",
      requirements: ["Accept a square matrix and matching right-hand-side vector; return a SymPy column matrix.", "Use exact symbolic linear algebra and preserve symbols in the input.", "Raise `ValueError` for incompatible dimensions or a singular matrix."],
      packages: ["sympy"],
      starter: "import sympy as sp\n\ndef solve_exact_system(matrix, rhs):\n    # Return the exact solution to matrix * x = rhs.\n    pass",
      tests: [
        { name: "Preserve exact rational values", code: "solution = solve_exact_system([[2, 3], [5, 4]], [8, 13])\nassert solution == sp.Matrix([1, 2])" },
        { name: "Keep symbolic parameters exact", code: "a = sp.symbols('a')\nsolution = solve_exact_system([[1, a], [0, 2]], [3, 4])\nassert sp.simplify(sp.Matrix([[1, a], [0, 2]])*solution - sp.Matrix([3, 4])) == sp.zeros(2, 1)" },
        { name: "Reject a singular matrix", code: "try:\n    solve_exact_system([[1, 2], [2, 4]], [1, 2])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Build a Taylor polynomial symbolically",
      brief: "Approximate a function near a chosen point using its Taylor series. SymPy keeps the coefficients exact, making it easy to inspect which derivatives contribute at each order.",
      requirements: ["Accept a SymPy expression, symbol, expansion point, and non-negative degree.", "Return the truncated Taylor polynomial without the big-O term.", "Reject a negative degree."],
      packages: ["sympy"],
      starter: "import sympy as sp\n\ndef taylor_polynomial(expression, variable, point, degree):\n    # Return the exact Taylor polynomial about point.\n    pass",
      tests: [
        { name: "Expand sine near zero", code: "x = sp.symbols('x')\nexpected = x - sp.Rational(1, 6)*x**3 + sp.Rational(1, 120)*x**5\nassert sp.expand(taylor_polynomial(sp.sin(x), x, 0, 5) - expected) == 0" },
        { name: "Expand about a nonzero point", code: "x = sp.symbols('x')\nassert sp.expand(taylor_polynomial(x**2, x, 2, 2)) == x**2" },
        { name: "Reject a negative degree", code: "x = sp.symbols('x')\ntry:\n    taylor_polynomial(sp.exp(x), x, 0, -1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
      ]
    },
    {
      title: "Find an exact nullspace basis",
      brief: "A nullspace contains every vector that a matrix maps to zero. SymPy can return a basis of exact vectors, exposing rank deficiency without floating-point thresholds.",
      requirements: ["Accept a finite rectangular matrix and return SymPy's exact nullspace basis as a list of column matrices.", "Return an empty list for a full-column-rank matrix.", "Every returned basis vector must satisfy A @ v = 0 exactly."],
      packages: ["sympy"],
      starter: "import sympy as sp\n\ndef exact_nullspace(matrix):\n    # Return an exact basis for the matrix nullspace.\n    pass",
      tests: [
        { name: "Find a rational nullspace basis", code: "A = sp.Matrix([[1, 2, 3], [2, 4, 6]])\nbasis = exact_nullspace(A)\nassert len(basis) == 2 and all(A*v == sp.zeros(2, 1) for v in basis)" },
        { name: "Return no vectors for full column rank", code: "assert exact_nullspace(sp.eye(3)) == []" },
        { name: "Preserve exact coefficients", code: "A = sp.Matrix([[2, 1]])\nbasis = exact_nullspace(A)\nassert len(basis) == 1 and A*basis[0] == sp.zeros(1, 1)" }
      ]
    }
  ]
};

const finalChallenges = [
  {
    id: "final-data", title: "Clean and standardize measurements", topic: "Python · NumPy · statistics",
    brief: "Implement a reusable numerical preprocessing function. Input is a 2D array with missing or infinite values. Drop any row containing a non-finite value, then standardize each remaining column to mean 0 and standard deviation 1. Constant columns become zero.",
    requirements: ["Return a NumPy array; do not mutate the input.", "Drop rows containing NaN or infinity.", "Standardize each column, protecting constant columns."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef clean_and_standardize(data):\n    # Return finite rows with each column standardized.\n    pass",
    tests: [
      { name: "Drop invalid rows and standardize", code: "result = clean_and_standardize([[1, 10], [2, 20], [float('nan'), 99], [3, 30]])\nassert result.shape == (3, 2)\nassert np.allclose(result.mean(axis=0), [0, 0])\nassert np.allclose(result.std(axis=0), [1, 1])" },
      { name: "Handle constant columns", code: "result = clean_and_standardize([[1, 4], [3, 4]])\nassert np.allclose(result, [[-1, 0], [1, 0]])" },
      { name: "Handle no valid rows", code: "assert clean_and_standardize([[float('inf'), 1]]).shape == (0, 2)" }
    ]
  },
  {
    id: "final-signal", title: "Analyze a sampled signal", topic: "NumPy · SciPy · Matplotlib",
    brief: "Create a small analysis function for sampled signal data. Return the trapezoidal area under the signal and a Matplotlib Axes containing a labeled line plot.",
    requirements: ["Compute area using `scipy.integrate.trapezoid`.", "Plot time against signal and label axes `Time (s)` and `Signal`.", "Return `(area, ax)`; do not call `show()`."],
    packages: ["scipy", "matplotlib"],
    starter: "import matplotlib.pyplot as plt\nfrom scipy.integrate import trapezoid\n\ndef analyze_signal(time, signal):\n    # Return the integral and a labeled Axes.\n    pass",
    tests: [
      { name: "Integrate the sampled signal", code: "area, ax = analyze_signal([0, 1, 2], [0, 2, 0])\nassert abs(area - 2) < 1e-9" },
      { name: "Plot the samples", code: "area, ax = analyze_signal([0, 1, 2], [0, 2, 0])\nassert len(ax.lines) == 1\nassert list(ax.lines[0].get_ydata()) == [0, 2, 0]" },
      { name: "Label axes and return Axes", code: "area, ax = analyze_signal([0, 1, 2], [0, 2, 0])\nassert ax.get_xlabel() == 'Time (s)' and ax.get_ylabel() == 'Signal'" }
    ]
  },
  {
    id: "final-optimize", title: "Fit a simple model", topic: "SciPy · optimization · model validation",
    brief: "Fit a straight line to paired measurements by minimizing squared error with SciPy. Return slope and intercept; the evaluator will test on different data, including noisy observations.",
    requirements: ["Use `scipy.optimize.curve_fit` to fit `y = slope * x + intercept`.", "Return `(slope, intercept)` as numeric scalars.", "Do not assume the test data is noise-free."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.optimize import curve_fit\n\ndef fit_line(x, y):\n    # Fit y = slope*x + intercept and return both parameters.\n    pass",
    tests: [
      { name: "Fit an exact line", code: "slope, intercept = fit_line([0, 1, 2, 3], [4, 6, 8, 10])\nassert abs(slope - 2) < 1e-5 and abs(intercept - 4) < 1e-5" },
      { name: "Fit a line with a different slope", code: "slope, intercept = fit_line([-2, 0, 2, 4], [9, 5, 1, -3])\nassert abs(slope + 2) < 1e-5 and abs(intercept - 5) < 1e-5" },
      { name: "Return numeric parameters", code: "result = fit_line([0, 1, 2], [1, 2, 3])\nassert len(result) == 2 and all(np.isscalar(v) for v in result)" }
    ]
  },
  {
    id: "final-metrics", title: "Evaluate a classifier", topic: "Python · machine learning · metrics",
    brief: "Build an evaluation helper that reports accuracy and per-class precision from true and predicted labels. Classes with no predicted positives should have precision 0.",
    requirements: ["Return a dictionary with `accuracy` and `precision` keys.", "Precision maps each class label to its precision.", "Validate that inputs are non-empty and have equal lengths."],
    starter: "def evaluate_classifier(actual, predicted):\n    # Return accuracy and per-class precision.\n    pass",
    tests: [
      { name: "Compute accuracy and class precision", code: "result = evaluate_classifier(['cat', 'dog', 'cat', 'dog'], ['cat', 'cat', 'cat', 'dog'])\nassert result['accuracy'] == 0.75\nassert result['precision'] == {'cat': 2/3, 'dog': 1.0}" },
      { name: "Handle a class with no predictions", code: "result = evaluate_classifier([0, 1], [0, 0])\nassert result['precision'] == {0: 0.5, 1: 0.0}" },
      { name: "Validate empty input", code: "try:\n    evaluate_classifier([], [])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-linear", title: "Solve a calibration model", topic: "MATLAB → NumPy · linear algebra",
    brief: "A sensor calibration model gives several linear equations for unknown parameters. Solve the overdetermined system by least squares and return the coefficient vector.",
    requirements: ["Use `numpy.linalg.lstsq` rather than forming an inverse.", "Accept a 2D design matrix and 1D observations.", "Return the fitted coefficients as a one-dimensional array."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef calibrate(design, observations):\n    # Return least-squares coefficients for the calibration model.\n    pass",
    tests: [
      { name: "Recover known coefficients", code: "a = np.array([[1, 0], [1, 1], [1, 2], [1, 3]], dtype=float)\ny = np.array([2, 5, 8, 11], dtype=float)\nassert np.allclose(calibrate(a, y), [2, 3])" },
      { name: "Fit noisy overdetermined data", code: "a = np.column_stack([np.ones(5), np.arange(5)])\ny = np.array([1.1, 2.8, 5.2, 6.9, 9.1])\ncoeff = calibrate(a, y)\nassert coeff.shape == (2,) and abs(coeff[1] - 2) < 0.1" },
      { name: "Return coefficients usable in prediction", code: "a = np.array([[1, 2], [1, 4], [1, 6]], dtype=float)\ncoeff = calibrate(a, [5, 9, 13])\nassert np.allclose(a @ coeff, [5, 9, 13])" }
    ]
  },
  {
    id: "final-ode", title: "Simulate a cooling process", topic: "Calculus · ODEs · simulation",
    brief: "Model an object cooling toward ambient temperature with Newton's law of cooling. Integrate the ODE and return temperatures at requested times.",
    requirements: ["Use `scipy.integrate.solve_ivp` with explicit evaluation times.", "Model `dT/dt = -rate * (T - ambient)`.", "Return one temperature for each requested time."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef simulate_cooling(rate, ambient, initial, times):\n    # Integrate Newton's law of cooling.\n    pass",
    tests: [
      { name: "Match the analytical solution", code: "times = np.linspace(0, 5, 11)\nexpected = 20 + (100-20)*np.exp(-0.4*times)\nassert np.allclose(simulate_cooling(0.4, 20, 100, times), expected, rtol=2e-4)" },
      { name: "Approach ambient temperature", code: "result = simulate_cooling(0.8, 18, 90, [0, 1, 2, 3])\nassert result[0] == 90 and 18 < result[-1] < result[0]" },
      { name: "Handle an object already at ambient", code: "assert np.allclose(simulate_cooling(1, 25, 25, [0, 1, 2]), 25)" }
    ]
  },
  {
    id: "final-spectrum", title: "Measure a signal's dominant frequency", topic: "Signals · FFT · visualization",
    brief: "Analyze a sampled signal containing multiple tones. Return the frequency and amplitude of the strongest non-DC component using a real FFT.",
    requirements: ["Use the sample rate to construct the frequency axis.", "Ignore the zero-frequency component and normalize the one-sided FFT amplitude.", "Return `(frequency_hz, amplitude)` as numeric scalars."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef strongest_tone(signal, sample_rate):\n    # Return the dominant non-zero frequency and its amplitude.\n    pass",
    tests: [
      { name: "Find the strongest of two tones", code: "rate = 128\nt = np.arange(256)/rate\nsignal = 0.3*np.sin(2*np.pi*5*t) + 1.2*np.sin(2*np.pi*16*t)\nfreq, amplitude = strongest_tone(signal, rate)\nassert abs(freq-16) < 1e-9 and abs(amplitude-1.2) < 1e-9" },
      { name: "Ignore a constant offset", code: "rate = 64\nt = np.arange(128)/rate\nfreq, _ = strongest_tone(10 + np.sin(2*np.pi*7*t), rate)\nassert abs(freq-7) < 1e-9" },
      { name: "Use a different sample rate", code: "rate = 200\nt = np.arange(400)/rate\nfreq, _ = strongest_tone(np.sin(2*np.pi*25*t), rate)\nassert abs(freq-25) < 1e-9" }
    ]
  },
  {
    id: "final-inference", title: "Report an estimate with uncertainty", topic: "Statistics · inference · reproducibility",
    brief: "Estimate a population mean from a sample and report a two-sided Student t confidence interval. Your function must make the interval narrower as the sample provides more information.",
    requirements: ["Return the sample mean and confidence interval bounds.", "Use sample standard deviation and the t distribution.", "Raise ValueError for fewer than two observations."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import t\n\ndef summarize_mean(values, confidence=0.95):\n    # Return (mean, lower_bound, upper_bound).\n    pass",
    tests: [
      { name: "Estimate mean and interval", code: "mean, low, high = summarize_mean([2, 4, 6, 8])\nassert mean == 5 and low < mean < high" },
      { name: "Return a narrower interval for more data", code: "small_result = summarize_mean([1, 2, 3, 4])\nlarge_result = summarize_mean([1, 2, 3, 4] * 10)\nsmall = small_result[2] - small_result[1]\nlarge = large_result[2] - large_result[1]\nassert large < small" },
      { name: "Reject an undersized sample", code: "try:\n    summarize_mean([2])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-monte-carlo", title: "Estimate π with Monte Carlo simulation", topic: "Probability · simulation · uncertainty",
    brief: "Estimate π by sampling points uniformly from a square and measuring the fraction inside the unit circle. Return both the estimate and its approximate Monte Carlo standard error.",
    requirements: ["Use a local `np.random.default_rng(seed)` and a vectorized simulation.", "Return `(estimate, standard_error)` as Python floats.", "Validate that the sample count is a positive integer."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef estimate_pi(n_samples, seed):\n    # Return a Monte Carlo estimate of pi and its standard error.\n    pass",
    tests: [
      { name: "Estimate π within its simulation uncertainty", code: "estimate, error = estimate_pi(200000, 42)\nassert abs(estimate - np.pi) < 4*error and error > 0" },
      { name: "Repeat exactly with a seed", code: "assert estimate_pi(1000, 7) == estimate_pi(1000, 7)" },
      { name: "Reject invalid sample counts", code: "for n in (0, -3, 2.5):\n    try:\n        estimate_pi(n, 1)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-welch", title: "Analyze a two-group experiment", topic: "Statistics · group comparison · inference",
    brief: "Estimate treatment-minus-control mean difference with a Welch t interval and two-sided p-value. Keep the direction explicit and do not assume equal group variances.",
    requirements: ["Use sample variances and Welch–Satterthwaite degrees of freedom.", "Return difference, standard error, t statistic, p-value, degrees of freedom, and confidence interval.", "Reject groups with fewer than two finite observations or confidence outside (0, 1)."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import t\n\ndef welch_report(treatment, control, confidence=0.95):\n    # Return a Welch mean-difference estimate, interval, and test.\n    pass",
    tests: [
      { name: "Estimate a difference with a Welch interval", code: "r = welch_report([8, 9, 10, 11, 12], [1, 2, 3, 4, 5])\nassert r['difference'] == 7 and r['standard_error'] > 0\nlo, hi = r['confidence_interval']\nassert lo < 7 < hi and r['p_value'] < 0.05" },
      { name: "Keep treatment-minus-control direction", code: "r = welch_report([1, 2, 3], [5, 6, 7], .9)\nassert r['difference'] == -4 and r['t_statistic'] < 0 and r['p_value'] > 0" },
      { name: "Reject invalid samples and confidence", code: "for a, b, level in (([1], [1, 2], .95), ([1, float('nan')], [2, 3], .95), ([1, 2], [2, 3], 1)):\n    try:\n        welch_report(a, b, level)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-categorical", title: "Measure association in categorical data", topic: "Statistics · contingency tables · effect size",
    brief: "Analyze a treatment-by-outcome contingency table. Return the chi-square independence test, expected counts, and Cramér's V so the result includes an interpretable measure of association.",
    requirements: ["Use `scipy.stats.chi2_contingency` with continuity correction disabled.", "Return statistic, p-value, degrees of freedom, expected counts, and Cramér's V.", "Validate a finite, nonnegative 2D integer table with positive total and at least two rows and columns."],
    packages: ["numpy", "scipy"],
    starter: "import numpy as np\nfrom scipy.stats import chi2_contingency\n\ndef categorical_report(observed):\n    # Return a chi-square independence test and Cramer's V.\n    pass",
    tests: [
      { name: "Report association and expected counts", code: "r = categorical_report([[30, 10], [20, 40]])\nassert r['degrees_of_freedom'] == 1 and r['p_value'] < 0.001\nassert np.allclose(r['expected'], [[20, 20], [30, 30]])\nassert 0 <= r['cramers_v'] <= 1" },
      { name: "Return zero association for equal proportions", code: "r = categorical_report([[10, 10], [20, 20]])\nassert r['p_value'] == 1.0 and abs(r['cramers_v']) < 1e-12" },
      { name: "Reject invalid or degenerate tables", code: "for table in ([[0, 0], [0, 0]], [[1, -1], [2, 3]], [[1.5, 2], [3, 4]], [[1, 2, 3]]):\n    try:\n        categorical_report(table)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-quadrature", title: "Integrate a response curve", topic: "Calculus · quadrature · error analysis",
    brief: "Compute the area under a response curve and report whether the estimated numerical error meets a requested tolerance.",
    requirements: ["Use `scipy.integrate.quad` and return `(value, error)`.", "Accept an arbitrary scalar function and integration bounds.", "Preserve the sign when bounds are reversed."],
    packages: ["scipy"],
    starter: "from scipy.integrate import quad\n\ndef area_under_curve(function, start, end):\n    # Return the integral and estimated absolute error.\n    pass",
    tests: [
      { name: "Integrate a polynomial response", code: "value, error = area_under_curve(lambda x: 3*x*x, 0, 2)\nassert abs(value - 8) < 1e-10 and error >= 0" },
      { name: "Integrate a periodic response", code: "import math\nvalue, _ = area_under_curve(math.sin, 0, math.pi)\nassert abs(value - 2) < 1e-10" },
      { name: "Respect oriented bounds", code: "forward, _ = area_under_curve(lambda x: x*x, 0, 1)\nbackward, _ = area_under_curve(lambda x: x*x, 1, 0)\nassert abs(forward + backward) < 1e-12" }
    ]
  },
  {
    id: "final-control", title: "Analyze a first-order system", topic: "Signals & systems · transfer functions",
    brief: "Build and evaluate the step response of a first-order transfer function. Compare the numerical response with its expected steady-state gain.",
    requirements: ["Use SciPy's continuous-time TransferFunction and step-response tools.", "Return values on the requested time grid.", "Validate the system time constant."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.signal import TransferFunction, step\n\ndef system_step(gain, time_constant, times):\n    # Return the unit-step response of gain/(time_constant*s + 1).\n    pass",
    tests: [
      { name: "Match a known first-order response", code: "times = np.array([0, 0.5, 1, 1.5], dtype=float)\nresult = system_step(3, 2, times)\nassert np.allclose(result, 3*(1-np.exp(-times/2)), atol=1e-8)" },
      { name: "Return samples at the requested times", code: "assert system_step(1, 1, [0, 0.2, 0.4]).shape == (3,)" },
      { name: "Reject an invalid time constant", code: "try:\n    system_step(1, -1, [0, 1])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-symbolic", title: "Derive and verify an exact integral", topic: "Symbolic calculus · numerical verification",
    brief: "Find an exact antiderivative with SymPy, then verify its derivative symbolically. The result should remain exact and adapt to the supplied expression.",
    requirements: ["Use SymPy integration without converting to floating point.", "Return an expression whose derivative equals the input.", "Work for polynomial and trigonometric expressions."],
    packages: ["sympy"],
    starter: "import sympy as sp\n\ndef antiderivative(expression, variable):\n    # Return an exact symbolic antiderivative.\n    pass",
    tests: [
      { name: "Verify a polynomial antiderivative", code: "x = sp.symbols('x')\nresult = antiderivative(3*x**2 + 2*x, x)\nassert sp.simplify(sp.diff(result, x) - (3*x**2 + 2*x)) == 0" },
      { name: "Verify a trigonometric antiderivative", code: "x = sp.symbols('x')\nresult = antiderivative(sp.cos(x), x)\nassert sp.simplify(sp.diff(result, x) - sp.cos(x)) == 0" },
      { name: "Preserve exact symbolic form", code: "x = sp.symbols('x')\nassert isinstance(antiderivative(x, x), sp.Expr)" }
    ]
  },
  {
    id: "final-sparse", title: "Summarize a sparse matrix", topic: "Sparse arrays · SciPy · memory",
    brief: "Use a CSR sparse matrix to summarize row sums and density.",
    requirements: ["Convert the input to CSR.", "Return a dict with `row_sums` (1D ndarray) and `density` (float).", "Density is nonzeros divided by total elements."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy import sparse\n\ndef sparse_summary(data):\n    # Return row_sums and density for the input matrix.\n    pass",
    tests: [
      { name: "Row sums are correct", code: "result = sparse_summary([[1, 0, 2], [0, 3, 4]])\nassert np.array_equal(result['row_sums'], [3, 7])" },
      { name: "Density is nonzero fraction", code: "result = sparse_summary([[1, 0, 2], [0, 3, 4]])\nassert abs(result['density'] - 4/6) < 1e-12" },
      { name: "All-zero matrix has zero density", code: "result = sparse_summary([[0, 0], [0, 0]])\nassert result['density'] == 0 and np.array_equal(result['row_sums'], [0, 0])" }
    ]
  },
  {
    id: "final-images", title: "Measure bright regions", topic: "Image processing · NumPy · segmentation",
    brief: "Segment bright pixels and report count, foreground mean intensity, and a bounding box.",
    requirements: ["Treat pixels >= cutoff as foreground.", "Return a dict with `count` (int), `mean_foreground` (float or None), and `bbox` (row_start, row_stop, col_start, col_stop) half-open, or None when empty.", "Use vectorized NumPy operations."],
    packages: ["numpy"],
    starter: "import numpy as np\n\ndef measure_regions(image, cutoff):\n    # Return count, mean_foreground, and bbox.\n    pass",
    tests: [
      { name: "Count foreground pixels", code: "m = measure_regions([[0, 5, 0], [0, 7, 0]], 4)\nassert m['count'] == 2" },
      { name: "Mean foreground intensity", code: "m = measure_regions([[0, 5, 0], [0, 7, 0]], 4)\nassert abs(m['mean_foreground'] - 6) < 1e-12" },
      { name: "Bounding box encloses bright pixels", code: "m = measure_regions([[0, 0, 0], [0, 9, 0], [0, 8, 0]], 4)\nassert m['bbox'] == (1, 3, 1, 2)" },
      { name: "Empty foreground", code: "m = measure_regions([[0, 0], [0, 0]], 5)\nassert m['count'] == 0 and m['bbox'] is None and m['mean_foreground'] is None" }
    ]
  },
  {
    id: "final-pandas", title: "Aggregate a sensor table", topic: "pandas · cleaning · aggregation",
    brief: "Parse CSV text with pandas, coerce bad readings to NaN, drop them, and return per-sensor statistics.",
    requirements: ["Read CSV text with `pandas.read_csv(StringIO(...))`.", "Coerce the value column to numeric and drop missing rows.", "Return a plain Python dict mapping each sensor to `{'mean': float, 'count': int, 'max': float}`."],
    packages: ["pandas"],
    starter: "from io import StringIO\nimport pandas as pd\n\ndef sensor_stats(csv_text):\n    # Return per-sensor mean, count, and max.\n    pass",
    tests: [
      { name: "Per-sensor aggregates", code: "s = sensor_stats('sensor,value\\nA,2\\nA,4\\nB,9\\n')\nassert s['A']['count'] == 2 and abs(s['A']['mean'] - 3.0) < 1e-9 and abs(s['B']['max'] - 9.0) < 1e-9" },
      { name: "Malformed readings are dropped", code: "s = sensor_stats('sensor,value\\nA,2\\nA,unknown\\nB,8\\n')\nassert s['A']['count'] == 1 and abs(s['B']['mean'] - 8.0) < 1e-9" },
      { name: "All-invalid returns empty dict", code: "assert sensor_stats('sensor,value\\nA,\\n') == {}" }
    ]
  },
  {
    id: "final-sklearn", title: "Fit a classifier pipeline", topic: "scikit-learn · pipelines · evaluation",
    brief: "Fit a scaled logistic-regression pipeline on a train/test split and return test accuracy and correct count.",
    requirements: ["Build a pipeline with `StandardScaler` and `LogisticRegression`.", "Split with `train_test_split(..., random_state=0)`.", "Return `(accuracy, n_correct)` as Python `float` and `int`."],
    packages: ["scikit-learn", "numpy"],
    starter: "from sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\nimport numpy as np\n\ndef fit_and_score(X, y):\n    # Split, fit a pipeline, and return test accuracy and correct count.\n    pass",
    tests: [
      { name: "High accuracy on separable data", code: "X = np.array([[0.0], [0.1], [0.2], [0.3], [10.0], [10.1], [10.2], [10.3]])\ny = np.array([0, 0, 0, 0, 1, 1, 1, 1])\nacc, correct = fit_and_score(X, y)\nassert acc >= 0.75" },
      { name: "Return Python scalars", code: "X = np.array([[0.0], [1.0], [2.0], [3.0]])\ny = np.array([0, 0, 1, 1])\nacc, correct = fit_and_score(X, y)\nassert isinstance(acc, float) and isinstance(correct, int)" },
      { name: "Correct count is non-negative", code: "X = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])\ny = np.array([0, 0, 1, 1, 0, 1])\nacc, correct = fit_and_score(X, y)\nassert 0 <= acc <= 1 and correct >= 0" }
    ]
  },
  {
    id: "final-filter", title: "Remove high-frequency noise", topic: "Signal filtering · SciPy",
    brief: "Design a Butterworth low-pass filter and apply zero-phase filtering. Validate the cutoff against the Nyquist frequency.",
    requirements: ["Use `scipy.signal.butter` with `output='sos'` and `sosfiltfilt`.", "Raise `ValueError` when `cutoff` is not in `(0, sample_rate/2)`.", "Return a filtered array with the same shape."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.signal import butter, sosfiltfilt\n\ndef denoise(signal, cutoff, sample_rate):\n    # Return the low-pass-filtered signal.\n    pass",
    tests: [
      { name: "Pass a constant signal", code: "sig = np.full(200, 3.0)\nassert np.allclose(denoise(sig, 5, 100), 3, atol=1e-6)" },
      { name: "Attenuate a high-frequency tone", code: "rate = 100\nt = np.arange(500) / rate\nclean = np.sin(2*np.pi*2*t)\nnoisy = clean + 0.5*np.sin(2*np.pi*20*t)\nfilt = denoise(noisy, 5, rate)\nassert np.std(filt[30:-30] - clean[30:-30]) < 0.1" },
      { name: "Reject an above-Nyquist cutoff", code: "try:\n    denoise(np.ones(100), 60, 100)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-systems", title: "Simulate a damped oscillator", topic: "Systems modeling · ODEs · SciPy",
    brief: "Model x'' + 2*zeta*omega*x' + omega^2*x = 0 as a first-order system and integrate it with solve_ivp.",
    requirements: ["Use `solve_ivp` on the state `[position, velocity]`.", "Accept damping ratio, natural frequency, initial position, and times.", "Return position values on the requested time grid."],
    packages: ["scipy"],
    starter: "import numpy as np\nfrom scipy.integrate import solve_ivp\n\ndef oscillator(damping, omega, initial, times):\n    # Return positions on the requested time grid.\n    pass",
    tests: [
      { name: "Starts at the initial position", code: "r = oscillator(0.2, 2, 3, [0, 0.5, 1])\nassert abs(r[0] - 3) < 1e-8" },
      { name: "Matches the requested time grid", code: "assert oscillator(0.1, 1, 1, [0, 0.5, 1]).shape == (3,)" },
      { name: "Damping reduces late-time amplitude", code: "r = oscillator(0.3, 2, 1, np.linspace(0, 10, 101))\nassert abs(r[-1]) < 0.2" }
    ]
  }
];

const pythonFoundationsChallenges = [
  {
    id: "final-python-temperature", title: "Convert a batch of temperatures", topic: "Python basics · lists · functions",
    brief: "Write `celsius_to_fahrenheit(values)`. Assume `values` is a list of numbers in Celsius. Convert every value to Fahrenheit and return the converted values as a new list in the same order. For example, `[-40, 0, 100]` should produce `[-40.0, 32.0, 212.0]`.",
    requirements: ["Convert each value with `F = C * 9 / 5 + 32`; do not filter out readings. Negative Celsius values are valid.", "Do not modify the input list.", "Return `[]` when the input is `[]`. You do not need to handle strings, `None`, or other non-numeric values."],
    starter: "def celsius_to_fahrenheit(values):\n    # Convert every Celsius value and return a new list.\n    pass",
    tests: [
      { name: "Convert a batch of values", code: "assert celsius_to_fahrenheit([0, 100, -40]) == [32.0, 212.0, -40.0]" },
      { name: "Handle empty input", code: "assert celsius_to_fahrenheit([]) == []" },
      { name: "Do not mutate the input", code: "values = [10, 20]\ncelsius_to_fahrenheit(values)\nassert values == [10, 20]" }
    ]
  },
  {
    id: "final-python-word-count", title: "Count words in a note", topic: "Python basics · strings · dictionaries",
    brief: "Create a case-insensitive word counter. Treat punctuation as a separator so words next to commas or periods are counted normally.",
    requirements: ["Return a dictionary mapping lowercase words to counts.", "Ignore punctuation and repeated whitespace.", "Return an empty dictionary when there are no words."],
    starter: "import string\n\ndef count_words(text):\n    # Return a lowercase word-count dictionary.\n    pass",
    tests: [
      { name: "Count repeated words regardless of case", code: "assert count_words('Heat heat, FLOW!') == {'heat': 2, 'flow': 1}" },
      { name: "Ignore punctuation and extra spaces", code: "assert count_words('one... two, one') == {'one': 2, 'two': 1}" },
      { name: "Handle empty text", code: "assert count_words('  !!!  ') == {}" }
    ]
  },
  {
    id: "final-python-summary", title: "Summarize a dataset", topic: "Python basics · loops · validation",
    brief: "Write a function that returns basic descriptive statistics for a non-empty sequence of numbers. A clear error is better than a misleading summary of no data.",
    requirements: ["Return `count`, `mean`, `minimum`, and `maximum` in a dictionary.", "Raise `ValueError` for empty input.", "Work for negative and positive values."],
    starter: "def summarize(values):\n    # Return count, mean, minimum, and maximum.\n    pass",
    tests: [
      { name: "Summarize mixed values", code: "assert summarize([-2, 1, 7]) == {'count': 3, 'mean': 2.0, 'minimum': -2, 'maximum': 7}" },
      { name: "Reject empty input", code: "try:\n    summarize([])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" },
      { name: "Handle a single value", code: "assert summarize([4]) == {'count': 1, 'mean': 4.0, 'minimum': 4, 'maximum': 4}" }
    ]
  },
  {
    id: "final-python-groups", title: "Group and compare measurements", topic: "Python basics · records · dictionaries",
    brief: "Given a list of measurement records, calculate the mean value for each group. This models a common workflow with data represented as ordinary Python dictionaries.",
    requirements: ["Each record has `group` and numeric `value` fields.", "Return a dictionary mapping each group to its mean.", "Handle groups with different numbers of records."],
    starter: "def group_means(records):\n    # Return the mean value for each group.\n    pass",
    tests: [
      { name: "Calculate means for multiple groups", code: "records = [{'group': 'A', 'value': 2}, {'group': 'B', 'value': 10}, {'group': 'A', 'value': 4}]\nassert group_means(records) == {'A': 3.0, 'B': 10.0}" },
      { name: "Handle a single record", code: "assert group_means([{'group': 'only', 'value': 7}]) == {'only': 7.0}" },
      { name: "Handle no records", code: "assert group_means([]) == {}" }
    ]
  },
  {
    id: "final-python-filter", title: "Filter and transform a list", topic: "Python basics · conditions · comprehensions",
    brief: "Keep values in a range and return their squares. Combines filtering, transformation, and validation.",
    requirements: ["Return a new list of squares for values where `low <= v <= high`.", "Raise `ValueError` if `low > high`.", "Do not mutate the input."],
    starter: "def square_in_range(values, low, high):\n    # Return squares of values within [low, high].\n    pass",
    tests: [
      { name: "Filter and square", code: "assert square_in_range([1, 2, 3, 4, 5], 2, 4) == [4, 9, 16]" },
      { name: "Empty result", code: "assert square_in_range([1, 10], 4, 5) == []" },
      { name: "Reject reversed bounds", code: "try:\n    square_in_range([1, 2], 5, 2)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('Expected ValueError')" }
    ]
  },
  {
    id: "final-python-csv", title: "Parse simple name/value rows", topic: "Python basics · strings · error handling",
    brief: "Parse text containing `name,value` rows. Skip blank lines, rows without a comma, and values that are not numeric.",
    requirements: ["Split each non-blank line on the first comma.", "Skip rows without a comma or with a non-numeric value.", "Return a dict mapping name to float value."],
    starter: "def parse_rows(text):\n    # Return {name: float(value)} from parseable rows.\n    pass",
    tests: [
      { name: "Parse well-formed rows", code: "assert parse_rows('a,1\\nb,2.5\\n') == {'a': 1.0, 'b': 2.5}" },
      { name: "Skip rows without a comma", code: "assert parse_rows('a,1\\nbad\\nb,2\\n') == {'a': 1.0, 'b': 2.0}" },
      { name: "Skip non-numeric values", code: "assert parse_rows('a,1\\nb,oops\\n') == {'a': 1.0}" }
    ]
  },
  {
    id: "final-python-count", title: "Count items across nested lists", topic: "Python basics · loops · dictionaries",
    brief: "Given a list of lists, count how many times each item appears across all sublists.",
    requirements: ["Accept a list of iterables.", "Return a dict of item counts.", "Empty outer list returns an empty dict."],
    starter: "def flatten_count(groups):\n    # Return total count of each item across all groups.\n    pass",
    tests: [
      { name: "Count across groups", code: "assert flatten_count([[1, 2, 1], [2, 3]]) == {1: 2, 2: 2, 3: 1}" },
      { name: "Empty outer list", code: "assert flatten_count([]) == {}" },
      { name: "Works with strings", code: "assert flatten_count([['a', 'b'], ['a']]) == {'a': 2, 'b': 1}" }
    ]
  }
];

const storageKey = "fieldnotes-scientific-python-progress";
const groups = [...new Set(lessons.map((lesson) => lesson.group))];
const nav = document.querySelector("#course-nav");
const lessonView = document.querySelector("#lesson-view");
const breadcrumb = document.querySelector("#breadcrumb-current");
const sidebarProgress = document.querySelector("#sidebar-progress");
const toast = document.querySelector("#toast");
const matlabPathShortcut = document.querySelector("#matlab-path-shortcut");
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const themeStorageKey = "fieldnotes-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function readThemePreference() {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch (error) {
    console.warn("Could not read the saved color theme.", error);
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  themeToggle.querySelector(".theme-icon").textContent = theme === "dark" ? "☀" : "☾";
  themeColor.setAttribute("content", theme === "dark" ? "#171b18" : "#f5f4ef");
}

let hasThemePreference = false;
const savedTheme = readThemePreference();
if (savedTheme) hasThemePreference = true;
applyTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  hasThemePreference = true;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.warn("Could not save the color theme.", error);
    showToast("Your theme preference could not be saved in this browser.");
  }
  applyTheme(theme);
});

systemTheme.addEventListener("change", (event) => {
  if (!hasThemePreference) applyTheme(event.matches ? "dark" : "light");
});

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      completed: Array.isArray(saved.completed) ? saved.completed.filter((id) => lessons.some((lesson) => lesson.id === id)) : [],
      examPassed: Boolean(saved.examPassed),
      bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : null,
      pythonExamPassed: Boolean(saved.pythonExamPassed),
      pythonBestScore: Number.isFinite(saved.pythonBestScore) ? saved.pythonBestScore : null,
      drafts: saved.drafts && typeof saved.drafts === "object" ? saved.drafts : {}
    };
  } catch (error) {
    console.warn("Could not read saved course progress.", error);
    return { completed: [], examPassed: false, bestScore: null, pythonExamPassed: false, pythonBestScore: null, drafts: {} };
  }
}

let progress = readProgress();
let activeId = lessons[0].id;
let toastTimer;
let pyodidePromise;
let pyodideInstance;
const loadedPackages = new Set();

const pyodideUrl = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch (error) {
    console.warn("Could not save course progress.", error);
    showToast("Progress could not be saved in this browser.");
  }
  updateProgress();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function updateProgress() {
  sidebarProgress.textContent = `${progress.completed.length} of ${lessons.length} complete`;
  document.querySelectorAll(".lesson-link").forEach((button) => {
    const isComplete = progress.completed.includes(button.dataset.lessonId);
    button.classList.toggle("is-complete", isComplete);
    button.querySelector(".nav-check").textContent = isComplete ? "✓" : "";
    if (button.dataset.lessonTitle) {
      button.setAttribute("aria-label", `${button.dataset.lessonTitle}${isComplete ? ", completed" : ""}`);
    }
  });
  const examButton = document.querySelector("#exam-link");
  if (examButton) {
    examButton.classList.toggle("is-complete", progress.examPassed);
    examButton.querySelector(".nav-check").textContent = progress.examPassed ? "✓" : "";
    examButton.setAttribute("aria-label", `Final knowledge check${progress.examPassed ? ", passed" : ""}`);
  }
  const pythonExamButton = document.querySelector("#python-exam-link");
  if (pythonExamButton) {
    pythonExamButton.classList.toggle("is-complete", progress.pythonExamPassed);
    pythonExamButton.querySelector(".nav-check").textContent = progress.pythonExamPassed ? "✓" : "";
    pythonExamButton.setAttribute("aria-label", `Python foundations test${progress.pythonExamPassed ? ", passed" : ""}`);
  }
}

function handleCourseNavigation(event) {
  const lessonButton = event.target.closest("[data-lesson-id]");
  if (lessonButton) {
    activeId = lessonButton.dataset.lessonId;
    renderLesson();
  } else if (event.target.closest("#python-exam-link")) {
    renderPythonFoundationsExam();
  } else if (event.target.closest("#exam-link")) {
    renderExam();
  }
}

matlabPathShortcut.addEventListener("click", (event) => {
  handleCourseNavigation(event);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function renderNavigation() {
  nav.innerHTML = groups.map((group) => {
    const items = lessons.map((lesson, index) => ({ lesson, index })).filter(({ lesson }) => lesson.group === group);
    return `<section class="nav-group" aria-label="${group}">
      <div class="nav-group-title">${group}</div>
      ${items.map(({ lesson, index }) => `<button class="lesson-link" type="button" data-lesson-id="${lesson.id}" data-lesson-title="${lesson.title}">
        <span class="nav-number">${String(index + 1).padStart(2, "0")}</span><span class="nav-title">${lesson.short}</span><span class="nav-check" aria-hidden="true"></span>
      </button>`).join("")}
    </section>${group === "Using Python" ? `<button class="lesson-link exam-link python-exam-link" id="python-exam-link" type="button">
      <span class="exam-symbol" aria-hidden="true">✳</span><span class="nav-title">Python foundations test</span><span class="nav-check" aria-hidden="true"></span>
    </button>` : ""}`;
  }).join("") + `<button class="lesson-link exam-link" id="exam-link" type="button">
    <span class="exam-symbol" aria-hidden="true">✳</span><span class="nav-title">Final knowledge check</span><span class="nav-check" aria-hidden="true"></span>
  </button>`;
  nav.removeEventListener("click", handleCourseNavigation);
  nav.addEventListener("click", handleCourseNavigation);
  updateProgress();
}

function renderLesson() {
  const lesson = lessons.find((item) => item.id === activeId);
  const index = lessons.indexOf(lesson);
  const exercise = codingExercises[lesson.id];
  const teaching = lesson.teaching || supplementaryTeaching[lesson.id];
  const visualization = lesson.visualization || supplementaryVisualizations[lesson.id];
  const mathExercises = supplementaryCodingExercises[lesson.id] || [];
  const complete = progress.completed.includes(lesson.id);
  breadcrumb.textContent = lesson.group.toUpperCase();
  document.querySelectorAll(".lesson-link").forEach((button) => button.classList.toggle("is-active", button.dataset.lessonId === lesson.id));
  const sourceUrl = lesson.sourceUrl || `https://lectures.scientific-python.org/${lesson.source}`;
  const sourceLabel = lesson.sourceLabel || (lesson.sourceUrl ? "Read the official Python tutorial" : "Explore this chapter in the original lectures");
  const nextLesson = lessons[index + 1];
  const isEndOfPythonSection = lesson.group === "Using Python" && (!nextLesson || nextLesson.group !== lesson.group);
  lessonView.innerHTML = `
    <div class="lesson-heading">
      <div class="lesson-meta"><span class="lesson-tag">${lesson.group}</span><span class="meta-divider">·</span><span>${lesson.time} read</span></div>
      <h1>${lesson.title}</h1>
      <p class="lesson-intro">${lesson.intro}</p>
    </div>
    ${lesson.id === "ecosystem" ? renderCourseRoadmap() : ""}
    <div class="lesson-body">
      <section class="learn-card" aria-labelledby="learn-title">
        <div class="card-eyebrow"><span class="eyebrow-icon">✳</span> THE ESSENTIALS</div>
        <h2 id="learn-title">A few ideas to take with you</h2>
        <ul class="takeaway-list">${lesson.takeaways.map((item) => `<li><span class="takeaway-check" aria-hidden="true">↗</span><span>${item}</span></li>`).join("")}</ul>
        <a class="source-reference" href="${sourceUrl}" target="_blank" rel="noreferrer">${sourceLabel} <span aria-hidden="true">↗</span></a>
      </section>
      ${teaching ? renderTeaching(teaching) : ""}
      ${visualization ? renderVisualization(visualization, lesson.id) : ""}
      ${lesson.example ? renderExample(lesson.example) : ""}
      ${lesson.workflow ? renderWorkflow(lesson.workflow) : ""}
      ${lesson.translation ? renderTranslation(lesson.translation) : ""}
      ${lesson.project ? renderProject(lesson.project) : ""}
      ${renderCodeExercise(exercise, lesson.id, complete)}
      ${mathExercises.map((challenge, challengeIndex) => renderCodeExercise(challenge, `${lesson.id}-math-${challengeIndex + 1}`, false)).join("")}
      <div class="lesson-footer">
        <span>${String(index + 1).padStart(2, "0")} <span class="footer-divider">/</span> ${String(lessons.length).padStart(2, "0")}</span>
        <div class="lesson-pager">
          ${index > 0 ? `<button class="pager-button" type="button" data-go="${lessons[index - 1].id}">← Previous</button>` : ""}
          ${isEndOfPythonSection ? '<button class="pager-button pager-next" type="button" data-python-exam="true">Take Python test →</button>' : index < lessons.length - 1 ? `<button class="pager-button pager-next" type="button" data-go="${lessons[index + 1].id}">Next lesson →</button>` : '<button class="pager-button pager-next" type="button" data-exam="true">Go to final test →</button>'}
        </div>
      </div>
    </div>`;
  bindCodeExercise(exercise, lesson.id, lessonView.querySelector(`#run-code-${lesson.id}`), (results) => {
    const passed = results.length === exercise.tests.length && results.every((result) => result.passed);
    if (passed && !progress.completed.includes(lesson.id)) {
      progress.completed.push(lesson.id);
      saveProgress();
      showToast("Nice work — coding challenge complete.");
      const completion = lessonView.querySelector(".completion-note");
      if (completion) completion.textContent = "✓ Lesson completed";
      else lessonView.querySelector(".editor-actions").insertAdjacentHTML("beforeend", '<span class="completion-note"><span aria-hidden="true">✓</span> Lesson completed</span>');
    }
  });
  mathExercises.forEach((challenge, challengeIndex) => {
    const draftId = `${lesson.id}-math-${challengeIndex + 1}`;
    bindCodeExercise(challenge, draftId, lessonView.querySelector(`#run-code-${draftId}`));
  });
  bindVisualizations();
  lessonView.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
    activeId = button.dataset.go;
    renderLesson();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
  const examButton = lessonView.querySelector("[data-exam]");
  if (examButton) examButton.addEventListener("click", renderExam);
  const pythonExamButton = lessonView.querySelector("[data-python-exam]");
  if (pythonExamButton) pythonExamButton.addEventListener("click", renderPythonFoundationsExam);
}

function renderCourseRoadmap() {
  return `<section class="course-roadmap" aria-labelledby="course-roadmap-title">
    <div class="card-eyebrow"><span class="eyebrow-icon">→</span> YOUR LEARNING PATH</div>
    <h2 id="course-roadmap-title">From Python basics to engineering analysis</h2>
    <p>Follow the full 45-lesson course, or jump straight to the MATLAB workflow track.</p>
    <div class="course-roadmap-links">
      <button class="course-roadmap-link" type="button" data-go="python">
        <span class="roadmap-number">01</span><strong>Python foundations</strong><small>Language, functions, debugging</small>
      </button>
      <button class="course-roadmap-link" type="button" data-go="numpy">
        <span class="roadmap-number">02</span><strong>Scientific Python</strong><small>NumPy, plotting, SciPy</small>
      </button>
      <button class="course-roadmap-link" type="button" data-go="matlab-bridge">
        <span class="roadmap-number">03</span><strong>MATLAB workflows</strong><small>Math, data, signals, systems</small>
      </button>
    </div>
  </section>`;
}

function renderTranslation(items) {
  return `<section class="translation-card" aria-label="MATLAB to Python reference">
    <div class="card-eyebrow"><span class="eyebrow-icon">↔</span> MATLAB → PYTHON QUICK REFERENCE</div>
    <div class="translation-rows">${items.map((item) => `<div class="translation-row"><span>${escapeHtml(item.task)}</span><code>${escapeHtml(item.matlab)}</code><span class="translation-arrow" aria-hidden="true">→</span><code>${escapeHtml(item.python)}</code></div>`).join("")}</div>
  </section>`;
}

function renderWorkflow(steps) {
  return `<section class="workflow-card" aria-label="Run Python outside this course">
    <div class="card-eyebrow"><span class="eyebrow-icon">▶</span> A PRACTICAL WORKFLOW</div>
    <ol class="workflow-steps">${steps.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><pre><code>${escapeHtml(step.code)}</code></pre></li>`).join("")}</ol>
  </section>`;
}

function renderExample(code) {
  return `<section class="example-card" aria-label="Python pattern">
    <div class="card-eyebrow"><span class="eyebrow-icon">{}</span> PYTHON PATTERN</div>
    <pre><code>${escapeHtml(code)}</code></pre>
  </section>`;
}

function renderTeaching(teaching) {
  return `<section class="teaching-card" aria-label="In-depth teaching">
    <div class="card-eyebrow"><span class="eyebrow-icon">✳</span> BUILD THE IDEA</div>
    <h2>Understand why it works</h2>
    <p class="teaching-intro">${escapeHtml(teaching.why)}</p>
    <div class="teaching-section">
      <h3>Worked example</h3>
      <ol class="worked-steps">${teaching.worked.map((step) => `<li>
        <strong>${escapeHtml(step.title)}</strong>
        <p>${escapeHtml(step.text)}</p>
        ${step.code ? `<pre><code>${escapeHtml(step.code)}</code></pre>` : ""}
      </li>`).join("")}</ol>
    </div>
    <div class="math-foundation">
      <h3>Mathematical foundation</h3>
      <p>${escapeHtml(teaching.mathematics)}</p>
    </div>
    <div class="teaching-section">
      <h3>Common mistakes and how to avoid them</h3>
      <ul class="mistake-list">${teaching.mistakes.map((mistake) => `<li>
        <strong>${escapeHtml(mistake.title)}</strong><p>${escapeHtml(mistake.text)}</p>
      </li>`).join("")}</ul>
    </div>
    <div class="teaching-section">
      <h3>Progressive practice</h3>
      <ol class="practice-ladder">${teaching.practice.map((item) => `<li>
        <strong>${escapeHtml(item.level)}</strong><p>${escapeHtml(item.prompt)}</p>
        <details><summary>Hint</summary><p>${escapeHtml(item.hint)}</p></details>
      </li>`).join("")}</ol>
    </div>
  </section>`;
}

function renderProject(project) {
  return `<section class="project-card" aria-label="Applied scientific computing project">
    <div class="card-eyebrow"><span class="eyebrow-icon">↗</span> APPLIED PROJECT</div>
    <h2>From raw experiment to scientific report</h2>
    <p>${escapeHtml(project.scenario)}</p>
    <h3>Example experimental dataset</h3>
    <pre class="project-dataset"><code>${escapeHtml(project.dataset)}</code></pre>
    <ol class="project-stages">${project.stages.map((stage) => `<li>
      <strong>${escapeHtml(stage.title)}</strong><p>${escapeHtml(stage.detail)}</p>
    </li>`).join("")}</ol>
    <div class="math-foundation"><h3>Model behind the analysis</h3><p>${escapeHtml(project.mathematics)}</p></div>
  </section>`;
}

function renderConceptVisualization(config, visualId) {
  const value = Number(config.value);
  return `<section class="visual-lab" data-concept-visualization="${visualId}" aria-labelledby="visual-title-${visualId}">
    <div class="card-eyebrow"><span class="eyebrow-icon">∿</span> INTERACTIVE MODEL</div>
    <h2 id="visual-title-${visualId}">${config.title}</h2>
    <p>${config.description}</p>
    <svg class="visual-chart concept-chart" viewBox="0 0 600 250" role="img" aria-label="${config.title}">
      ${renderConceptGraphic(config, value)}
    </svg>
    ${config.kind === "series" ? '<div class="visual-legend"><span class="legend-sine">sin(x) · samples</span><span class="legend-cosine">cos(x) · line</span></div>' : ""}
    <label class="single-visual-control">${config.control} <input type="range" min="${config.min}" max="${config.max}" step="${config.step}" value="${config.value}" data-concept-control aria-label="${config.control}"><output data-concept-value>${value}</output>${config.unit ? ` ${config.unit}` : ""}</label>
    <output class="visual-readout" data-concept-readout aria-live="polite">${renderConceptReadout(config, value)}</output>
    <p class="visual-caption">${config.caption}</p>
  </section>`;
}

function renderConceptGraphic(config, value) {
  const mapX = (x, min, max) => 50 + ((x - min) / (max - min)) * 500;
  const mapY = (y, min, max) => 205 - ((y - min) / (max - min)) * 155;
  const axis = `<line class="visual-axis" x1="50" y1="205" x2="550" y2="205"></line><line class="visual-axis" x1="50" y1="50" x2="50" y2="205"></line>`;
  const pathFor = (fn, minX, maxX, minY, maxY, count) => Array.from({ length: count + 1 }, (_, index) => {
    const x = minX + ((maxX - minX) * index) / count;
    return `${index === 0 ? "M" : "L"}${mapX(x, minX, maxX).toFixed(2)},${mapY(fn(x), minY, maxY).toFixed(2)}`;
  }).join(" ");

  if (config.kind === "flow") {
    const steps = config.steps;
    return steps.map(([label], index) => {
      const x = 30 + index * 143;
      const active = index === Math.round(value);
      const arrow = index < steps.length - 1 ? `<text class="visual-flow-arrow" x="${x + 125}" y="128">→</text>` : "";
      return `<g class="visual-flow-node${active ? " is-active" : ""}">
        <rect x="${x}" y="85" width="112" height="74" rx="8"></rect>
        <text class="visual-flow-step" x="${x + 56}" y="108">STEP ${index + 1}</text>
        <text class="visual-flow-label" x="${x + 56}" y="133">${escapeHtml(label)}</text>
      </g>${arrow}`;
    }).join("");
  }
  if (config.kind === "references") {
    const copied = Math.round(value) === 1;
    return `<text class="visual-axis-label" x="150" y="52">Variable names</text><text class="visual-axis-label" x="430" y="52">List objects</text>
      <rect class="visual-flow-node is-active" x="75" y="75" width="130" height="48" rx="7"></rect><text class="visual-flow-label" x="140" y="104">a = [1, 2]</text>
      <rect class="visual-flow-node is-active" x="75" y="145" width="130" height="48" rx="7"></rect><text class="visual-flow-label" x="140" y="174">b = ${copied ? "a.copy()" : "a"}</text>
      <path class="visual-flow-link" d="${copied ? "M205 99 C285 99 300 117 360 117" : "M205 99 C285 99 300 130 360 130"}"></path>
      <path class="visual-flow-link${copied ? "" : " is-shared"}" d="${copied ? "M205 169 C285 169 300 151 360 151" : "M205 169 C285 169 300 130 360 130"}"></path>
      <rect class="visual-object-box" x="360" y="${copied ? "92" : "107"}" width="150" height="48" rx="7"></rect><text class="visual-flow-label" x="435" y="${copied ? "121" : "136"}">[1, 2]</text>
      ${copied ? `<rect class="visual-object-box" x="360" y="157" width="150" height="42" rx="7"></rect><text class="visual-flow-label" x="435" y="183">independent copy</text>` : ""}
      <text class="visual-axis-label" x="435" y="224">${copied ? "two distinct objects" : "one shared object"}</text>`;
  }
  if (config.kind === "threshold") {
    const samples = [1.2, 2.4, 3.8, 4.2, 5.1, 6.3, 7.0, 8.5, 9.3];
    const lineY = mapY(value, 0, 10);
    return `${axis}<line class="visual-threshold-line" x1="50" y1="${lineY}" x2="550" y2="${lineY}"></line>
      ${samples.map((sample, index) => {
        const x = 82 + index * 53;
        const y = 205 - sample * 15.5;
        return `<rect class="visual-bar${sample >= value ? " is-selected" : ""}" x="${x}" y="${y}" width="27" height="${sample * 15.5}" rx="3"></rect>`;
      }).join("")}
      <text class="visual-axis-label" x="300" y="235">Reading number →</text>`;
  }
  if (config.kind === "series") {
    const count = Math.round(value);
    const sine = pathFor((x) => Math.sin(x), 0, Math.PI * 2, -1.2, 1.2, count - 1);
    const cosine = pathFor((x) => Math.cos(x), 0, Math.PI * 2, -1.2, 1.2, count - 1);
    const points = Array.from({ length: count }, (_, index) => {
      const x = (Math.PI * 2 * index) / (count - 1);
      return `<circle class="visual-point" cx="${mapX(x, 0, Math.PI * 2)}" cy="${mapY(Math.sin(x), -1.2, 1.2)}" r="3.5"></circle>`;
    }).join("");
    const zeroY = mapY(0, -1.2, 1.2);
    return `<line class="visual-axis" x1="50" y1="${zeroY}" x2="550" y2="${zeroY}"></line><line class="visual-axis" x1="50" y1="50" x2="50" y2="205"></line>
      <path class="visual-curve" d="${sine}"></path><path class="visual-secondary-curve" d="${cosine}"></path><g>${points}</g>
      <text class="visual-axis-label" x="300" y="235">Ordered sample position</text>`;
  }
  if (config.kind === "quadratic") {
    const center = value;
    const curve = pathFor((x) => (x - center) ** 2, -3, 3, 0, 10, 100);
    const px = mapX(center, -3, 3);
    const py = mapY(0, 0, 10);
    return `${axis}<path class="visual-curve" d="${curve}"></path><line class="visual-gridline" x1="${px}" y1="55" x2="${px}" y2="205"></line>
      <circle class="visual-point" cx="${px}" cy="${py}" r="6"></circle><text class="visual-axis-label" x="300" y="235">Candidate parameter x</text>`;
  }
  if (config.kind === "matrix") {
    const axisValue = Math.round(value);
    const cells = Array.from({ length: 4 }, (_, row) => Array.from({ length: 5 }, (_, column) => {
      const selected = axisValue === 0 ? column === 2 : row === 2;
      const x = 155 + column * 58;
      const y = 54 + row * 39;
      return `<rect class="visual-matrix-cell${selected ? " is-selected" : ""}" x="${x}" y="${y}" width="52" height="33" rx="3"></rect><text class="visual-matrix-value" x="${x + 26}" y="${y + 21}">${row * 5 + column + 1}</text>`;
    }).join("")).join("");
    return `<text class="visual-axis-label" x="300" y="35">4 × 5 input array</text>${cells}
      <text class="visual-axis-label" x="300" y="236">${axisValue === 0 ? "axis=0: reduce rows → 5 column results" : "axis=1: reduce columns → 4 row results"}</text>`;
  }
  if (config.kind === "sparse") {
    const density = value;
    let nonzero = 0;
    const cells = Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, column) => {
      const score = ((row * 37 + column * 23 + row * column * 11) % 100);
      const present = score < density;
      if (present) nonzero += 1;
      const x = 185 + column * 45;
      const y = 38 + row * 39;
      return `<rect class="visual-matrix-cell${present ? " is-selected" : ""}" x="${x}" y="${y}" width="38" height="32" rx="3"></rect><text class="visual-matrix-value" x="${x + 19}" y="${y + 21}">${present ? "×" : "0"}</text>`;
    }).join("")).join("");
    return `<text class="visual-axis-label" x="300" y="27">5 × 5 matrix · ${nonzero} nonzero values</text>${cells}
      <text class="visual-axis-label" x="300" y="238">${25} dense entries vs ${nonzero} stored entries</text>`;
  }
  if (config.kind === "layout") {
    const columnMajor = Math.round(value) === 1;
    const cells = Array.from({ length: 3 }, (_, row) => Array.from({ length: 4 }, (_, column) => {
      const order = columnMajor ? column * 3 + row : row * 4 + column;
      const x = 165 + column * 70;
      const y = 55 + row * 48;
      return `<rect class="visual-matrix-cell${order === 0 ? " is-selected" : ""}" x="${x}" y="${y}" width="62" height="40" rx="3"></rect><text class="visual-matrix-value" x="${x + 31}" y="${y + 17}">A${row},${column}</text><text class="visual-layout-order" x="${x + 31}" y="${y + 32}">${order}</text>`;
    }).join("")).join("");
    return `<text class="visual-axis-label" x="300" y="33">${columnMajor ? "Column-major memory order" : "Row-major memory order"}</text>${cells}
      <text class="visual-axis-label" x="300" y="228">Numbers show the element's position in the flat buffer</text>`;
  }
  if (config.kind === "distribution") {
    const sampleSize = Math.round(value);
    const halfWidth = 1.96 / Math.sqrt(sampleSize);
    const curve = pathFor((x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI), -4, 4, 0, 0.45, 100);
    const left = mapX(-halfWidth, -4, 4);
    const right = mapX(halfWidth, -4, 4);
    return `${axis}<path class="visual-curve" d="${curve}"></path>
      <line class="visual-confidence-band" x1="${left}" y1="215" x2="${right}" y2="215"></line>
      <line class="visual-confidence-edge" x1="${left}" y1="202" x2="${left}" y2="226"></line><line class="visual-confidence-edge" x1="${right}" y1="202" x2="${right}" y2="226"></line>
      <line class="visual-gridline" x1="${mapX(0, -4, 4)}" y1="52" x2="${mapX(0, -4, 4)}" y2="205"></line>
      <text class="visual-axis-label" x="300" y="243">Illustrative sample-mean scale (σ units)</text>`;
  }
  if (config.kind === "derivative") {
    const point = value;
    if (config.model === "sinc") {
      const f = (x) => Math.abs(x) < 1e-8 ? 1 : Math.sin(x) / x;
      const curve = pathFor(f, -4, 4, -0.3, 1.1, 100);
      const px = mapX(point, -4, 4);
      const py = mapY(f(point), -0.3, 1.1);
      return `${axis}<path class="visual-curve" d="${curve}"></path><line class="visual-gridline" x1="50" y1="${mapY(1, -0.3, 1.1)}" x2="550" y2="${mapY(1, -0.3, 1.1)}"></line>
        <circle class="visual-point" cx="${px}" cy="${py}" r="6"></circle><text class="visual-axis-label" x="300" y="235">x approaching 0</text>`;
    }
    const curve = pathFor((x) => x * x, -2.5, 2.5, 0, 7, 100);
    const slope = 2 * point;
    const tangent = pathFor((x) => point * point + slope * (x - point), Math.max(-2.5, point - 0.8), Math.min(2.5, point + 0.8), 0, 7, 20);
    return `${axis}<path class="visual-curve" d="${curve}"></path><path class="visual-tangent" d="${tangent}"></path>
      <circle class="visual-point" cx="${mapX(point, -2.5, 2.5)}" cy="${mapY(point * point, 0, 7)}" r="6"></circle>
      <text class="visual-axis-label" x="300" y="235">x · tangent slope = 2x₀</text>`;
  }
  if (config.kind === "image") {
    const threshold = value;
    const pixels = Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, column) => {
      const dx = (column - 3.3) / 2.6;
      const dy = (row - 3.7) / 2.4;
      const intensity = Math.min(1, Math.max(0, Math.exp(-(dx * dx + dy * dy)) * 0.9 + (((row * 13 + column * 7) % 9) / 45)));
      const foreground = intensity >= threshold;
      const color = `rgb(${Math.round(245 - intensity * 110)}, ${Math.round(245 - intensity * 60)}, ${Math.round(240 - intensity * 100)})`;
      const x = 185 + column * 34;
      const y = 38 + row * 25;
      return `<rect class="visual-image-pixel${foreground ? " is-foreground" : ""}" x="${x}" y="${y}" width="30" height="21" rx="2" fill="${color}"><title>Intensity ${intensity.toFixed(2)}</title></rect>`;
    }).join("")).join("");
    return `<text class="visual-axis-label" x="300" y="25">Synthetic image intensity</text>${pixels}<text class="visual-axis-label" x="300" y="246">Pixel columns →</text>`;
  }
  if (config.kind === "classifier") {
    const boundary = value;
    const points = [[0.7, 1.2, 0], [1.2, 2.8, 0], [1.8, 4.1, 0], [2.4, 1.8, 0], [2.8, 3.3, 1], [3.3, 4.7, 1], [3.8, 2.1, 1], [4.3, 3.8, 1], [4.8, 1.4, 0], [5.3, 4.5, 1]];
    const dots = points.map(([x, y, label]) => {
      const predicted = x >= boundary ? 1 : 0;
      const correct = predicted === label;
      return `<circle class="visual-class-point class-${label}${correct ? "" : " is-wrong"}" cx="${mapX(x, 0, 6)}" cy="${mapY(y, 0, 6)}" r="7"><title>True class ${label}; predicted ${predicted}</title></circle>`;
    }).join("");
    const x = mapX(boundary, 0, 6);
    return `${axis}<line class="visual-threshold-line" x1="${x}" y1="50" x2="${x}" y2="205"></line>${dots}
      <text class="visual-axis-label" x="300" y="235">Feature value · vertical line is the decision threshold</text>`;
  }
  if (config.kind === "response") {
    const tau = value;
    const model = config.model || "decay";
    const response = (time) => model === "step" ? 1 - Math.exp(-time / tau) : model === "damped" ? Math.exp(-time / tau) * Math.cos(2 * Math.PI * 0.65 * time) : Math.exp(-time / tau);
    const curve = pathFor(response, 0, 6, model === "step" ? 0 : -1, 1.1, 100);
    const x = mapX(tau, 0, 6);
    const target = model === "step" ? 1 - Math.exp(-1) : model === "damped" ? Math.exp(-1) * Math.cos(2 * Math.PI * 0.65 * tau) : Math.exp(-1);
    return `${axis}<path class="visual-curve" d="${curve}"></path><line class="visual-gridline" x1="${x}" y1="55" x2="${x}" y2="205"></line>
      <circle class="visual-point" cx="${x}" cy="${mapY(target, model === "step" ? 0 : -1, 1.1)}" r="5"></circle>
      <text class="visual-axis-label" x="300" y="235">Time · vertical marker at τ</text>`;
  }
  if (config.kind === "growth") {
    const maxN = 100;
    const values = [
      { name: "O(n)", color: "visual-curve", fn: (n) => n / maxN },
      { name: "O(n log n)", color: "visual-secondary-curve", fn: (n) => (n * Math.log2(n)) / (maxN * Math.log2(maxN)) },
      { name: "O(n²)", color: "visual-growth-quadratic", fn: (n) => (n * n) / (maxN * maxN) }
    ];
    const paths = values.map(({ color, fn }) => `<path class="${color}" d="${pathFor(fn, 1, maxN, 0, 1, 100)}"></path>`).join("");
    const markers = values.map(({ color, fn }) => `<circle class="visual-growth-marker ${color}" cx="${mapX(value, 1, maxN)}" cy="${mapY(fn(value), 0, 1)}" r="5"></circle>`).join("");
    return `${axis}${paths}${markers}<text class="visual-axis-label" x="300" y="235">Input size n · normalized work</text>
      <text class="visual-tick" x="390" y="72">O(n)</text><text class="visual-tick" x="420" y="105">O(n log n)</text><text class="visual-tick" x="455" y="160">O(n²)</text>`;
  }
  if (config.kind === "area") {
    const intervals = Math.round(value);
    const width = 2 / intervals;
    const rectangles = Array.from({ length: intervals }, (_, index) => {
      const midpoint = (index + 0.5) * width;
      const height = midpoint * midpoint;
      const x = mapX(index * width, 0, 2);
      const y = mapY(height, 0, 4.5);
      const pixelWidth = (500 / intervals) - 1;
      return `<rect class="visual-area-rectangle" x="${x}" y="${y}" width="${pixelWidth}" height="${205 - y}"></rect>`;
    }).join("");
    const curve = pathFor((x) => x * x, 0, 2, 0, 4.5, 80);
    return `${axis}${rectangles}<path class="visual-curve" d="${curve}"></path><text class="visual-axis-label" x="300" y="235">x · area under y=x² from 0 to 2</text>`;
  }
  if (config.kind === "filter") {
    const cutoff = value;
    const response = (frequency) => 1 / Math.sqrt(1 + (frequency / cutoff) ** 8);
    const curve = pathFor(response, 0, 40, 0, 1.1, 100);
    const x = mapX(cutoff, 0, 40);
    const y = mapY(1 / Math.sqrt(2), 0, 1.1);
    return `${axis}<path class="visual-curve" d="${curve}"></path><line class="visual-threshold-line" x1="${x}" y1="55" x2="${x}" y2="205"></line>
      <line class="visual-gridline" x1="50" y1="${y}" x2="550" y2="${y}"></line><text class="visual-axis-label" x="300" y="235">Frequency · response is −3 dB at cutoff</text>`;
  }
  if (config.kind === "linear") {
    const slope = value;
    const xData = [0, 1, 2, 3, 4, 5];
    const yData = [1.1, 2.2, 2.7, 4.4, 4.8, 6.1];
    const fit = pathFor((x) => 1 + slope * x, 0, 5, 0, 7, 40);
    const marks = xData.map((x, index) => {
      const px = mapX(x, 0, 5);
      const observed = mapY(yData[index], 0, 7);
      const predicted = mapY(1 + slope * x, 0, 7);
      return `<line class="visual-residual" x1="${px}" y1="${observed}" x2="${px}" y2="${predicted}"></line><circle class="visual-point" cx="${px}" cy="${observed}" r="5"></circle>`;
    }).join("");
    return `${axis}${marks}<path class="visual-curve" d="${fit}"></path><text class="visual-axis-label" x="300" y="235">Predictor x · dashed marks are residuals</text>`;
  }
  if (config.kind === "table") {
    const group = Math.round(value) === 0 ? "A" : "B";
    const readings = { A: [18, 20, 22], B: [25, 27, 26] };
    return `<text class="visual-axis-label" x="300" y="40">Sensor group ${group} · temperature (°C)</text>
      ${["A", "B"].map((name, row) => {
        const y = 70 + row * 70;
        const active = name === group;
        const values = readings[name].map((reading, column) => `<rect class="visual-table-cell${active ? " is-selected" : ""}" x="${165 + column * 82}" y="${y}" width="72" height="48" rx="5"></rect><text class="visual-matrix-value" x="${201 + column * 82}" y="${y + 29}">${reading}</text>`).join("");
        return `<text class="visual-tick" x="120" y="${y + 28}">Sensor ${name}</text>${values}`;
      }).join("")}
      <text class="visual-axis-label" x="300" y="225">Each group is summarized separately</text>`;
  }
  return "";
}

function renderConceptReadout(config, value) {
  if (config.kind === "flow") {
    const [label, detail] = config.steps[Math.round(value)];
    return `Step ${Math.round(value) + 1}: ${label} — ${detail}`;
  }
  if (config.kind === "references") return Math.round(value) === 1 ? "a and b refer to separate list objects; mutating b leaves a unchanged." : "a and b refer to the same list object; mutating b also changes a.";
  if (config.kind === "threshold") {
    const samples = [1.2, 2.4, 3.8, 4.2, 5.1, 6.3, 7.0, 8.5, 9.3];
    return `${samples.filter((sample) => sample >= value).length} of ${samples.length} readings are at or above ${value.toFixed(1)}.`;
  }
  if (config.kind === "series") return `${Math.round(value)} measured points · the connected trace interpolates between ordered samples.`;
  if (config.kind === "quadratic") return `For f(x)=(x−${value.toFixed(1)})², the minimum is at x=${value.toFixed(1)} with f(x)=0.`;
  if (config.kind === "matrix") return Math.round(value) === 0 ? "axis=0 combines the four rows; five column values remain." : "axis=1 combines the five columns; four row values remain.";
  if (config.kind === "sparse") {
    const count = Array.from({ length: 25 }, (_, index) => ((Math.floor(index / 5) * 37 + (index % 5) * 23 + Math.floor(index / 5) * (index % 5) * 11) % 100) < value).filter(Boolean).length;
    return `${count} nonzeros stored instead of 25 dense values (${value.toFixed(0)}% target density).`;
  }
  if (config.kind === "layout") return Math.round(value) === 1 ? "Column-major order visits each column from top to bottom before moving right." : "Row-major order visits each row from left to right before moving down.";
  if (config.kind === "distribution") return `n=${Math.round(value)} · idealized 95% mean interval: ±${(1.96 / Math.sqrt(value)).toFixed(2)} standard errors.`;
  if (config.kind === "derivative" && config.model === "sinc") return `sin(${value.toFixed(1)})/${value.toFixed(1)} = ${(Math.sin(value) / value).toFixed(4)}; as x approaches 0, the limit is 1.`;
  if (config.kind === "derivative") return `At x₀=${value.toFixed(1)}, the tangent slope is f′(x₀)=2x₀=${(2 * value).toFixed(1)}.`;
  if (config.kind === "image") {
    const intensities = Array.from({ length: 64 }, (_, index) => {
      const row = Math.floor(index / 8);
      const column = index % 8;
      const dx = (column - 3.3) / 2.6;
      const dy = (row - 3.7) / 2.4;
      return Math.min(1, Math.max(0, Math.exp(-(dx * dx + dy * dy)) * 0.9 + (((row * 13 + column * 7) % 9) / 45)));
    });
    return `${intensities.filter((intensity) => intensity >= value).length} of 64 pixels are classified as foreground at threshold ${value.toFixed(2)}.`;
  }
  if (config.kind === "classifier") {
    const points = [[0.7, 0], [1.2, 0], [1.8, 0], [2.4, 0], [2.8, 1], [3.3, 1], [3.8, 1], [4.3, 1], [4.8, 0], [5.3, 1]];
    const correct = points.filter(([x, label]) => (x >= value ? 1 : 0) === label).length;
    return `Boundary x=${value.toFixed(1)} · ${correct}/${points.length} synthetic labels classified correctly.`;
  }
  if (config.kind === "response") {
    const model = config.model || "decay";
    if (model === "damped") return `τ=${value.toFixed(1)} · the oscillation's envelope has fallen to e⁻¹ ≈ 0.368 at t=τ.`;
    const atTau = model === "step" ? 1 - Math.exp(-1) : model === "damped" ? Math.exp(-1) * Math.cos(2 * Math.PI * 0.65 * value) : Math.exp(-1);
    return `τ=${value.toFixed(1)} · response at t=τ is ${atTau.toFixed(3)} of its initial-to-final change.`;
  }
  if (config.kind === "growth") return `n=${Math.round(value)} · normalized work: linear ${(value / 100).toFixed(2)}, n log₂n ${((value * Math.log2(value)) / (100 * Math.log2(100))).toFixed(2)}, quadratic ${((value * value) / 10000).toFixed(2)}.`;
  if (config.kind === "area") {
    const count = Math.round(value);
    const dx = 2 / count;
    const estimate = dx * Array.from({ length: count }, (_, index) => ((index + 0.5) * dx) ** 2).reduce((sum, item) => sum + item, 0);
    return `${count} midpoint strips · estimate ${estimate.toFixed(5)} · exact area 2.66667 · absolute error ${Math.abs(estimate - 8 / 3).toFixed(5)}.`;
  }
  if (config.kind === "filter") return `Cutoff ${value.toFixed(0)} Hz · response at cutoff is 0.707 (−3 dB); higher frequencies are increasingly attenuated.`;
  if (config.kind === "linear") {
    const xData = [0, 1, 2, 3, 4, 5];
    const yData = [1.1, 2.2, 2.7, 4.4, 4.8, 6.1];
    const residualSum = xData.reduce((sum, x, index) => sum + (yData[index] - (1 + value * x)) ** 2, 0);
    return `Slope ${value.toFixed(2)} · residual sum of squares ${residualSum.toFixed(2)}.`;
  }
  if (config.kind === "table") {
    const readings = Math.round(value) === 0 ? [18, 20, 22] : [25, 27, 26];
    const group = Math.round(value) === 0 ? "A" : "B";
    return `Sensor ${group}: n=${readings.length}, mean=${(readings.reduce((sum, item) => sum + item, 0) / readings.length).toFixed(1)} °C.`;
  }
  return "";
}

function renderVisualization(type, visualId) {
  if (typeof type !== "string") return renderConceptVisualization(type, visualId);
  if (type === "least-squares") {
    const observations = [[0, 1], [1, 2.1], [2, 2.8], [3, 4.2], [4, 4.9]];
    const mapX = (x) => 50 + x * 125;
    const mapY = (y) => 235 - y * 25;
    const slope = 1;
    const intercept = 1;
    const grid = Array.from({ length: 5 }, (_, index) => {
      const y = index * 2;
      return `<line class="visual-gridline" x1="50" y1="${mapY(y)}" x2="550" y2="${mapY(y)}"></line><text class="visual-tick" x="37" y="${mapY(y) + 4}">${y}</text>`;
    }).join("");
    const residuals = observations.map(([x, y]) => `<line class="visual-residual" data-x="${x}" data-y="${y}" x1="${mapX(x)}" y1="${mapY(y)}" x2="${mapX(x)}" y2="${mapY(slope * x + intercept)}"></line>`).join("");
    const points = observations.map(([x, y]) => `<circle class="visual-point" cx="${mapX(x)}" cy="${mapY(y)}" r="5"><title>Measured response ${y} at x ${x}</title></circle>`).join("");
    return `<section class="visual-lab" data-visualization="least-squares" aria-labelledby="least-squares-title">
      <div class="card-eyebrow"><span class="eyebrow-icon">◉</span> INTERACTIVE MODEL</div>
      <h2 id="least-squares-title">See least squares minimize residuals</h2>
      <p>Adjust the line. The dashed segments show each residual (observed minus predicted); the displayed loss is their squared sum.</p>
      <svg class="visual-chart" viewBox="0 0 600 285" role="img" aria-label="Measured points with an adjustable straight-line fit and residuals">
        ${grid}<line class="visual-axis" x1="50" y1="235" x2="550" y2="235"></line><line class="visual-axis" x1="50" y1="35" x2="50" y2="235"></line>
        <line class="visual-fit-line" data-model-line x1="${mapX(0)}" y1="${mapY(intercept)}" x2="${mapX(4)}" y2="${mapY(slope * 4 + intercept)}"></line>
        <g data-residuals>${residuals}</g><g>${points}</g>
        <text class="visual-axis-label" x="300" y="270">Predictor x</text><text class="visual-axis-label" transform="translate(15 145) rotate(-90)">Response y</text>
      </svg>
      <div class="visual-controls">
        <label> Slope <input type="range" min="0" max="1.5" step="0.05" value="1" data-slope aria-label="Adjust fitted line slope"><output data-slope-value>1.00</output></label>
        <label> Intercept <input type="range" min="0" max="2" step="0.05" value="1" data-intercept aria-label="Adjust fitted line intercept"><output data-intercept-value>1.00</output></label>
      </div>
      <output class="visual-readout" data-fit-readout aria-live="polite"></output>
      <p class="visual-caption">Least squares chooses the slope and intercept with the smallest squared residual sum. The best-fitting line still needs residual diagnostics and independent validation.</p>
    </section>`;
  }
  if (type === "finite-difference") {
    const mapX = (x) => 50 + x * 250;
    const mapY = (y) => 130 - y * 80;
    const curve = Array.from({ length: 81 }, (_, index) => {
      const x = index / 40;
      return `${index === 0 ? "M" : "L"}${mapX(x).toFixed(2)},${mapY(Math.sin(x)).toFixed(2)}`;
    }).join(" ");
    const h = 0.4;
    const leftX = 1 - h;
    const rightX = 1 + h;
    const derivative = (Math.sin(rightX) - Math.sin(leftX)) / (2 * h);
    const tangent = Math.cos(1);
    return `<section class="visual-lab" data-visualization="finite-difference" aria-labelledby="finite-difference-title">
      <div class="card-eyebrow"><span class="eyebrow-icon">∿</span> INTERACTIVE MODEL</div>
      <h2 id="finite-difference-title">How a finite difference estimates a derivative</h2>
      <p>The derivative at x=1 is the tangent slope. Move h to see the central secant approach it—and eventually feel the effects of a large step.</p>
      <svg class="visual-chart" viewBox="0 0 600 250" role="img" aria-label="Sine curve with tangent and adjustable central secant at x equals one">
        <line class="visual-gridline" x1="50" y1="${mapY(0)}" x2="550" y2="${mapY(0)}"></line>
        <line class="visual-axis" x1="50" y1="210" x2="550" y2="210"></line><line class="visual-axis" x1="50" y1="50" x2="50" y2="210"></line>
        <path class="visual-curve" d="${curve}"></path>
        <line class="visual-tangent" data-tangent x1="${mapX(0.35)}" y1="${mapY(Math.sin(1) + tangent * (0.35 - 1))}" x2="${mapX(1.65)}" y2="${mapY(Math.sin(1) + tangent * (1.65 - 1))}"></line>
        <line class="visual-secant" data-secant x1="${mapX(leftX)}" y1="${mapY(Math.sin(leftX))}" x2="${mapX(rightX)}" y2="${mapY(Math.sin(rightX))}"></line>
        <circle class="visual-point visual-difference-point" data-left-point cx="${mapX(leftX)}" cy="${mapY(Math.sin(leftX))}" r="5"></circle>
        <circle class="visual-point visual-difference-point" data-right-point cx="${mapX(rightX)}" cy="${mapY(Math.sin(rightX))}" r="5"></circle>
        <text class="visual-axis-label" x="300" y="240">x</text>
      </svg>
      <div class="visual-legend"><span class="legend-sine">sin(x)</span><span class="legend-tangent">Exact tangent</span><span class="legend-secant">Central secant</span></div>
      <label class="single-visual-control">Step size h <input type="range" min="0.05" max="0.8" step="0.05" value="0.4" data-step-size aria-label="Adjust finite difference step size"><output data-step-value>0.40</output></label>
      <output class="visual-readout" data-derivative-readout aria-live="polite"></output>
      <p class="visual-caption">The central-difference error is approximately proportional to h² for smooth functions, until floating-point rounding dominates.</p>
    </section>`;
  }
  if (type === "sampling") {
    const mapX = (x) => 50 + x * 500;
    const mapY = (y) => 130 - y * 80;
    const curve = Array.from({ length: 201 }, (_, index) => {
      const time = index / 200;
      return `${index === 0 ? "M" : "L"}${mapX(time).toFixed(2)},${mapY(Math.sin(2 * Math.PI * 9 * time)).toFixed(2)}`;
    }).join(" ");
    const sampleRate = 12;
    const points = Array.from({ length: sampleRate }, (_, index) => {
      const time = index / sampleRate;
      return `<circle class="visual-point visual-sample-point" cx="${mapX(time)}" cy="${mapY(Math.sin(2 * Math.PI * 9 * time))}" r="4"></circle>`;
    }).join("");
    return `<section class="visual-lab" data-visualization="sampling" aria-labelledby="sampling-title">
      <div class="card-eyebrow"><span class="eyebrow-icon">∿</span> INTERACTIVE MODEL</div>
      <h2 id="sampling-title">Sampling can hide a signal's true frequency</h2>
      <p>The continuous trace is a 9 Hz tone. Adjust the sampling rate and watch the measured points; below twice the tone frequency, a different apparent frequency can fit them.</p>
      <svg class="visual-chart" viewBox="0 0 600 250" role="img" aria-label="Continuous nine hertz sine wave with adjustable sample points">
        <line class="visual-gridline" x1="50" y1="130" x2="550" y2="130"></line>
        <line class="visual-axis" x1="50" y1="45" x2="50" y2="215"></line>
        <line class="visual-axis" x1="50" y1="210" x2="550" y2="210"></line>
        <path class="visual-curve" d="${curve}"></path>
        <g data-sample-points>${points}</g>
        <text class="visual-axis-label" x="300" y="240">Time (seconds)</text>
      </svg>
      <div class="visual-legend"><span class="legend-sine">True 9 Hz signal</span><span class="legend-samples">Measured samples</span></div>
      <label class="single-visual-control">Sampling rate <input type="range" min="8" max="32" step="1" value="12" data-sample-rate aria-label="Adjust sampling rate in samples per second"><output data-sample-rate-value>12</output> Hz</label>
      <output class="visual-readout" data-sampling-readout aria-live="polite"></output>
      <p class="visual-caption">The Nyquist frequency is half the sampling rate. In practice, sample comfortably above twice the highest frequency of interest and use an anti-alias filter before digitizing.</p>
    </section>`;
  }
  return "";
}

function bindVisualizations() {
  lessonView.querySelectorAll("[data-concept-visualization]").forEach(bindConceptVisualization);
  lessonView.querySelectorAll("[data-visualization]").forEach((lab) => {
    if (lab.dataset.visualization === "least-squares") bindLeastSquaresVisualization(lab);
    if (lab.dataset.visualization === "finite-difference") bindFiniteDifferenceVisualization(lab);
    if (lab.dataset.visualization === "sampling") bindSamplingVisualization(lab);
  });
}

function bindConceptVisualization(lab) {
  const config = supplementaryVisualizations[lab.dataset.conceptVisualization];
  const input = lab.querySelector("[data-concept-control]");
  const update = () => {
    const value = Number(input.value);
    lab.querySelector("[data-concept-value]").value = config.step >= 1 ? String(Math.round(value)) : value.toFixed(2);
    lab.querySelector("[data-concept-readout]").textContent = renderConceptReadout(config, value);
    lab.querySelector(".concept-chart").innerHTML = renderConceptGraphic(config, value);
  };
  input.addEventListener("input", update);
  update();
}

function bindLeastSquaresVisualization(lab) {
  const mapY = (y) => 235 - y * 25;
  const slopeInput = lab.querySelector("[data-slope]");
  const interceptInput = lab.querySelector("[data-intercept]");
  const update = () => {
    const slope = Number(slopeInput.value);
    const intercept = Number(interceptInput.value);
    let squaredError = 0;
    lab.querySelector("[data-model-line]").setAttribute("y1", mapY(intercept));
    lab.querySelector("[data-model-line]").setAttribute("y2", mapY(slope * 4 + intercept));
    lab.querySelectorAll(".visual-residual").forEach((line) => {
      const x = Number(line.dataset.x);
      const y = Number(line.dataset.y);
      line.setAttribute("y2", mapY(slope * x + intercept));
      squaredError += (y - (slope * x + intercept)) ** 2;
    });
    lab.querySelector("[data-slope-value]").value = slope.toFixed(2);
    lab.querySelector("[data-intercept-value]").value = intercept.toFixed(2);
    lab.querySelector("[data-fit-readout]").textContent = `ŷ = ${slope.toFixed(2)}x + ${intercept.toFixed(2)} · residual sum of squares = ${squaredError.toFixed(3)}`;
  };
  slopeInput.addEventListener("input", update);
  interceptInput.addEventListener("input", update);
  update();
}

function bindFiniteDifferenceVisualization(lab) {
  const mapX = (x) => 50 + x * 250;
  const mapY = (y) => 130 - y * 80;
  const input = lab.querySelector("[data-step-size]");
  const update = () => {
    const h = Number(input.value);
    const leftX = 1 - h;
    const rightX = 1 + h;
    const leftY = Math.sin(leftX);
    const rightY = Math.sin(rightX);
    const estimate = (rightY - leftY) / (2 * h);
    const exact = Math.cos(1);
    const secant = lab.querySelector("[data-secant]");
    secant.setAttribute("x1", mapX(leftX));
    secant.setAttribute("y1", mapY(leftY));
    secant.setAttribute("x2", mapX(rightX));
    secant.setAttribute("y2", mapY(rightY));
    lab.querySelector("[data-left-point]").setAttribute("cx", mapX(leftX));
    lab.querySelector("[data-left-point]").setAttribute("cy", mapY(leftY));
    lab.querySelector("[data-right-point]").setAttribute("cx", mapX(rightX));
    lab.querySelector("[data-right-point]").setAttribute("cy", mapY(rightY));
    lab.querySelector("[data-step-value]").value = h.toFixed(2);
    lab.querySelector("[data-derivative-readout]").textContent = `Central estimate: ${estimate.toFixed(6)} · exact cos(1): ${exact.toFixed(6)} · absolute error: ${Math.abs(estimate - exact).toExponential(2)}`;
  };
  input.addEventListener("input", update);
  update();
}

function bindSamplingVisualization(lab) {
  const mapX = (time) => 50 + time * 500;
  const mapY = (value) => 130 - value * 80;
  const input = lab.querySelector("[data-sample-rate]");
  const samplePoints = lab.querySelector("[data-sample-points]");
  const update = () => {
    const sampleRate = Number(input.value);
    const toneFrequency = 9;
    samplePoints.innerHTML = Array.from({ length: sampleRate }, (_, index) => {
      const time = index / sampleRate;
      const value = Math.sin(2 * Math.PI * toneFrequency * time);
      return `<circle class="visual-point visual-sample-point" cx="${mapX(time)}" cy="${mapY(value)}" r="4"></circle>`;
    }).join("");
    const folded = Math.abs(((toneFrequency + sampleRate / 2) % sampleRate) - sampleRate / 2);
    lab.querySelector("[data-sample-rate-value]").value = String(sampleRate);
    lab.querySelector("[data-sampling-readout]").textContent = sampleRate > 2 * toneFrequency
      ? `Sampling at ${sampleRate} Hz · Nyquist ${sampleRate / 2} Hz · 9 Hz tone is above the aliasing threshold`
      : sampleRate === 2 * toneFrequency
        ? `Sampling at the 18 Hz Nyquist limit · the 9 Hz tone's phase is ambiguous`
        : `Sampling at ${sampleRate} Hz · Nyquist ${sampleRate / 2} Hz · apparent alias frequency ≈ ${folded.toFixed(1)} Hz`;
  };
  input.addEventListener("input", update);
  update();
}

function renderCodeExercise(exercise, draftId, complete, isFinal) {
  const savedCode = progress.drafts[draftId];
  const code = typeof savedCode === "string" ? savedCode : exercise.starter;
  return `<section class="quiz-card code-exercise" aria-labelledby="exercise-title-${draftId}">
    <div class="quiz-topline"><span class="quiz-label"><span class="quiz-dot"></span> ${isFinal ? "FINAL CODING CHALLENGE" : "HANDS-ON PRACTICE"}</span><span class="question-count">${exercise.tests.length} TESTS</span></div>
    <h2 id="exercise-title-${draftId}">${exercise.title}</h2>
    <p class="exercise-brief">${exercise.brief}</p>
    <ul class="requirements">${exercise.requirements.map((requirement) => `<li>${requirement}</li>`).join("")}</ul>
    <label class="editor-label" for="code-editor-${draftId}">Your Python solution</label>
    <div class="editor-frame">
      <div class="editor-toolbar"><span class="file-tab">solution.py</span><span class="runtime-note" id="runtime-${draftId}">Tab indents · Esc exits editor · runs in browser</span></div>
      <textarea class="code-editor" id="code-editor-${draftId}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Write your Python solution">${escapeHtml(code)}</textarea>
    </div>
    <div class="editor-actions">
      <button class="button ${isFinal ? "button-secondary" : "button-primary"} run-code-button" id="run-code-${draftId}" type="button">Run tests <span aria-hidden="true">▶</span></button>
      <button class="text-button reset-code-button" data-reset-code="${draftId}" type="button">Reset starter code</button>
      ${complete ? '<span class="completion-note"><span aria-hidden="true">✓</span> Lesson completed</span>' : ""}
    </div>
    <div class="test-results" id="tests-${draftId}" aria-live="polite"></div>
  </section>`;
}

function handleEditorKeydown(event) {
  const editor = event.currentTarget;
  if (event.key === "Escape") {
    editor.blur();
    return;
  }
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const value = editor.value;

  if (event.key === "Tab") {
    event.preventDefault();
    if (start === end && !event.shiftKey) {
      editor.value = value.slice(0, start) + "    " + value.slice(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
    } else {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const block = value.slice(lineStart, end);
      const lines = block.split("\n");
      const updated = lines.map((line) => {
        if (event.shiftKey) return line.replace(/^ {1,4}/, "");
        return "    " + line;
      }).join("\n");
      editor.value = value.slice(0, lineStart) + updated + value.slice(end);
      editor.selectionStart = lineStart;
      editor.selectionEnd = lineStart + updated.length;
    }
    editor.dispatchEvent(new Event("input"));
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const currentLine = value.slice(lineStart, start);
    const indent = (currentLine.match(/^[ ]*/) || [""])[0];
    const extra = currentLine.trimEnd().endsWith(":") ? "    " : "";
    const insertion = "\n" + indent + extra;
    editor.value = value.slice(0, start) + insertion + value.slice(end);
    editor.selectionStart = editor.selectionEnd = start + insertion.length;
    editor.dispatchEvent(new Event("input"));
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function bindCodeExercise(exercise, draftId, runButton, onGrade) {
  const editor = lessonView.querySelector(`#code-editor-${draftId}`);
  const resultBox = lessonView.querySelector(`#tests-${draftId}`);
  const runtimeNote = lessonView.querySelector(`#runtime-${draftId}`);
  const resetButton = lessonView.querySelector(`[data-reset-code="${draftId}"]`);
  editor.addEventListener("keydown", handleEditorKeydown);
  editor.addEventListener("input", () => {
    progress.drafts[draftId] = editor.value;
    saveProgress();
  });
  resetButton.addEventListener("click", () => {
    editor.value = exercise.starter;
    progress.drafts[draftId] = exercise.starter;
    saveProgress();
    resultBox.innerHTML = "";
    runtimeNote.textContent = "Starter code restored.";
  });
  if (!runButton) return;
  runButton.addEventListener("click", async () => {
    if (!navigator.onLine && !pyodideInstance) {
      runtimeNote.textContent = "Offline — Python runtime has not been downloaded yet.";
      resultBox.className = "test-results is-error";
      resultBox.textContent = "You appear to be offline. Connect to the internet once to download the Python runtime.";
      return;
    }
    runButton.disabled = true;
    runButton.textContent = "Running Python…";
    resultBox.className = "test-results";
    resultBox.innerHTML = "";
    try {
      const { results, stdout, plot } = await runPythonTests(exercise, editor.value, runtimeNote);
      renderTestResults(resultBox, results, stdout, plot);
      onGrade?.(results);
    } catch (error) {
      runtimeNote.textContent = "Python runner unavailable.";
      resultBox.className = "test-results is-error";
      resultBox.textContent = `Could not run Python: ${error.message}. Check your internet connection and try again.`;
      console.error("Python execution failed.", error);
    } finally {
      runButton.disabled = false;
      runButton.innerHTML = 'Run tests <span aria-hidden="true">▶</span>';
    }
  });
}

async function getPythonRuntime(packages, runtimeNote) {
  if (!pyodidePromise) {
    runtimeNote.textContent = "Downloading Python runtime…";
    pyodidePromise = import(`${pyodideUrl}pyodide.mjs`)
      .then((module) => module.loadPyodide({ indexURL: pyodideUrl }))
      .catch((error) => {
        pyodidePromise = null;
        throw error;
      });
  } else if (!pyodideInstance) {
    runtimeNote.textContent = "Loading Python runtime…";
  }
  pyodideInstance = await pyodidePromise;
  const missingPackages = packages.filter((name) => !loadedPackages.has(name));
  if (missingPackages.length) {
    runtimeNote.textContent = `Loading ${missingPackages.join(", ")}…`;
    await pyodideInstance.loadPackage(missingPackages);
    missingPackages.forEach((name) => loadedPackages.add(name));
  }
  runtimeNote.textContent = "Python 3 · tests run locally in your browser";
  return pyodideInstance;
}

async function runPythonTests(exercise, code, runtimeNote) {
  const runtime = await getPythonRuntime(exercise.packages || [], runtimeNote);
  runtime.globals.set("_student_code", code);
  runtime.globals.set("_tests_json", JSON.stringify(exercise.tests));
  const payload = await runtime.runPythonAsync(`
import base64 as _b64, contextlib as _ctx, io as _io, json as _json, sys as _sys

if "matplotlib.pyplot" in _sys.modules:
    _sys.modules["matplotlib.pyplot"].close("all")

_base = {"__builtins__": __builtins__}
_results = []
_stdout_buf = _io.StringIO()
_plot_data = None

with _ctx.redirect_stdout(_stdout_buf):
    try:
        exec(_student_code, _base)
    except BaseException as _error:
        _results.append({"name": "Your code", "passed": False, "message": f"{type(_error).__name__}: {_error}"})
    else:
        for _test in _json.loads(_tests_json):
            _scope = dict(_base)
            try:
                exec(_test["code"], _scope)
                _results.append({"name": _test["name"], "passed": True, "message": "Passed"})
            except BaseException as _error:
                _results.append({"name": _test["name"], "passed": False, "message": f"{type(_error).__name__}: {_error}"})

if "matplotlib.pyplot" in _sys.modules:
    _plt = _sys.modules["matplotlib.pyplot"]
    _figs = _plt.get_fignums()
    if _figs:
        _img = _io.BytesIO()
        _plt.figure(_figs[-1]).savefig(_img, format="png", dpi=110, bbox_inches="tight")
        _plot_data = "data:image/png;base64," + _b64.b64encode(_img.getvalue()).decode("ascii")
    _plt.close("all")

_json.dumps({
    "results": _results,
    "stdout": _stdout_buf.getvalue()[:2000],
    "plot": _plot_data
})
`);
  return JSON.parse(payload);
}

function renderTestResults(container, results, stdout = "", plot = null) {
  const passed = results.filter((result) => result.passed).length;
  container.className = `test-results ${passed === results.length ? "is-pass" : "is-fail"}`;
  container.innerHTML = `<div class="test-summary">${passed === results.length ? "All tests passed." : `${passed} of ${results.length} tests passed.`}</div>
    <ul>${results.map((result) => `<li class="${result.passed ? "test-pass" : "test-fail"}"><span aria-hidden="true">${result.passed ? "✓" : "×"}</span><span><strong>${escapeHtml(result.name)}</strong>${result.passed ? "" : `<small>${escapeHtml(result.message)}</small>`}</span></li>`).join("")}</ul>
    ${stdout.trim() ? `<div class="test-stdout-wrap"><span>Console output</span><pre class="test-stdout">${escapeHtml(stdout.trimEnd())}</pre></div>` : ""}
    ${plot ? `<div class="test-plot-wrap"><span>Rendered figure</span><img class="test-plot" src="${plot}" alt="Matplotlib plot generated by your code"></div>` : ""}`;
}

function renderPythonFoundationsExam() {
  breadcrumb.textContent = "USING PYTHON · FINAL TEST";
  activeId = null;
  document.querySelectorAll(".lesson-link").forEach((button) => button.classList.remove("is-active"));
  document.querySelector("#python-exam-link").classList.add("is-active");
  lessonView.innerHTML = `
    <div class="lesson-heading exam-heading">
      <div class="lesson-meta"><span class="lesson-tag">Using Python</span><span class="meta-divider">·</span><span>${pythonFoundationsChallenges.length} challenges</span></div>
      <h1>Can you use Python?</h1>
      <p class="lesson-intro">Solve practical problems using Python's core tools: functions, strings, lists, loops, and dictionaries. This is a coding test, not a multiple-choice quiz.</p>
    </div>
    <div class="exam-summary"><span class="exam-summary-icon" aria-hidden="true">✳</span><div><strong>${pythonFoundationsChallenges.length} Python coding challenges</strong><span>Pass by completing at least 80% of the tests. Your code and best score are saved on this device.</span></div><span class="exam-total">${pythonFoundationsChallenges.length}<small>CHALLENGES</small></span></div>
    <div class="exam-form">
      ${pythonFoundationsChallenges.map((challenge) => renderCodeExercise(challenge, challenge.id, false, true)).join("")}
      <div class="exam-submit-row"><span class="exam-submit-hint">All challenge tests contribute to your score.</span><button class="button button-primary" type="button" id="submit-python-exam">Run Python test <span aria-hidden="true">→</span></button></div>
      <div id="python-exam-result" aria-live="polite"></div>
    </div>`;
  pythonFoundationsChallenges.forEach((challenge) =>
    bindCodeExercise(challenge, challenge.id, lessonView.querySelector(`#run-code-${challenge.id}`))
  );
  lessonView.querySelector("#submit-python-exam").addEventListener("click", gradePythonFoundationsExam);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function gradePythonFoundationsExam() {
  const submitButton = lessonView.querySelector("#submit-python-exam");
  const result = lessonView.querySelector("#python-exam-result");
  submitButton.disabled = true;
  submitButton.textContent = "Running Python test…";
  result.className = "exam-result";
  result.innerHTML = "";
  let score = 0;
  let total = 0;
  try {
    for (const challenge of pythonFoundationsChallenges) {
      const editor = lessonView.querySelector(`#code-editor-${challenge.id}`);
      const runtimeNote = lessonView.querySelector(`#runtime-${challenge.id}`);
      const { results, stdout, plot } = await runPythonTests(challenge, editor.value, runtimeNote);
      renderTestResults(lessonView.querySelector(`#tests-${challenge.id}`), results, stdout, plot);
      score += results.filter((item) => item.passed).length;
      total += challenge.tests.length;
    }
  } catch (error) {
    result.className = "exam-result is-incomplete";
    result.textContent = `Could not run the Python test: ${error.message}. Check your internet connection and try again.`;
    console.error("Python foundations assessment failed.", error);
    submitButton.disabled = false;
    submitButton.innerHTML = 'Run Python test <span aria-hidden="true">→</span>';
    return;
  }
  const percent = Math.round((score / total) * 100);
  const passed = percent >= 80;
  progress.pythonBestScore = progress.pythonBestScore === null ? percent : Math.max(progress.pythonBestScore, percent);
  if (passed) progress.pythonExamPassed = true;
  saveProgress();
  result.className = `exam-result ${passed ? "is-pass" : "is-retry"}`;
  result.innerHTML = `<div class="result-score">${percent}<span>%</span></div><div class="result-copy"><strong>${passed ? "You can use Python's core tools. Well done!" : "Keep practicing, then try again."}</strong><span>${score} of ${total} tests passed. ${passed ? "Your Python foundations result is saved." : "Your code stays in the editors so you can revise it."}${progress.pythonBestScore > percent ? ` Best score: ${progress.pythonBestScore}%.` : ""}</span></div>`;
  submitButton.disabled = false;
  submitButton.innerHTML = 'Run Python test again <span aria-hidden="true">↻</span>';
  updateProgress();
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderExam() {
  breadcrumb.textContent = "FINAL KNOWLEDGE CHECK";
  activeId = null;
  document.querySelectorAll(".lesson-link").forEach((button) => button.classList.remove("is-active"));
  document.querySelector("#exam-link").classList.add("is-active");
  lessonView.innerHTML = `
    <div class="lesson-heading exam-heading">
      <div class="lesson-meta"><span class="lesson-tag">End of course</span><span class="meta-divider">·</span><span>${finalChallenges.length} challenges</span></div>
      <h1>Put your skills to work<span class="title-period">.</span></h1>
      <p class="lesson-intro">No multiple choice. Solve ${finalChallenges.length} practical coding problems that combine ideas from the course. Your Python code runs in the browser against test cases.</p>
    </div>
    <div class="exam-summary"><span class="exam-summary-icon" aria-hidden="true">✳</span><div><strong>${finalChallenges.length} applied coding challenges</strong><span>Complete at least 80% of hidden tests to pass. Your code and best score are saved on this device.</span></div><span class="exam-total">${finalChallenges.length}<small>CHALLENGES</small></span></div>
    <div class="exam-form">
      ${finalChallenges.map((challenge) => renderCodeExercise(challenge, challenge.id, false, true)).join("")}
      <div class="exam-submit-row"><span class="exam-submit-hint">All challenge tests contribute to your score.</span><button class="button button-primary" type="button" id="submit-final">Run final test <span aria-hidden="true">→</span></button></div>
      <div id="exam-result" aria-live="polite"></div>
    </div>`;
  finalChallenges.forEach((challenge) =>
    bindCodeExercise(challenge, challenge.id, lessonView.querySelector(`#run-code-${challenge.id}`))
  );
  lessonView.querySelector("#submit-final").addEventListener("click", gradeExam);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function gradeExam() {
  const submitButton = lessonView.querySelector("#submit-final");
  const result = lessonView.querySelector("#exam-result");
  submitButton.disabled = true;
  submitButton.textContent = "Running final test…";
  result.className = "exam-result";
  result.innerHTML = "";
  let score = 0;
  let total = 0;
  try {
    for (const challenge of finalChallenges) {
      const editor = lessonView.querySelector(`#code-editor-${challenge.id}`);
      const runtimeNote = lessonView.querySelector(`#runtime-${challenge.id}`);
      const { results, stdout, plot } = await runPythonTests(challenge, editor.value, runtimeNote);
      renderTestResults(lessonView.querySelector(`#tests-${challenge.id}`), results, stdout, plot);
      score += results.filter((item) => item.passed).length;
      total += challenge.tests.length;
    }
  } catch (error) {
    result.className = "exam-result is-incomplete";
    result.textContent = `Could not run the final test: ${error.message}. Check your internet connection and try again.`;
    console.error("Final Python assessment failed.", error);
    submitButton.disabled = false;
    submitButton.innerHTML = 'Run final test <span aria-hidden="true">→</span>';
    return;
  }
  const percent = Math.round((score / total) * 100);
  const passed = percent >= 80;
  progress.bestScore = progress.bestScore === null ? percent : Math.max(progress.bestScore, percent);
  if (passed) progress.examPassed = true;
  saveProgress();
  result.className = `exam-result ${passed ? "is-pass" : "is-retry"}`;
  result.innerHTML = `<div class="result-score">${percent}<span>%</span></div><div class="result-copy"><strong>${passed ? "You passed. Nicely done!" : "Not passed yet — inspect the failing tests and try again."}</strong><span>${score} of ${total} tests passed. ${passed ? "Your course completion is saved." : "Your code stays in the editors so you can revise it."}${progress.bestScore > percent ? ` Best score: ${progress.bestScore}%.` : ""}</span></div>`;
  submitButton.disabled = false;
  submitButton.innerHTML = 'Run final test again <span aria-hidden="true">↻</span>';
  updateProgress();
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!progress.completed.length && !progress.examPassed && progress.bestScore === null && !progress.pythonExamPassed && progress.pythonBestScore === null && Object.keys(progress.drafts).length === 0) {
    showToast("There is no saved progress to reset.");
    return;
  }
  if (!window.confirm("Reset all lesson progress, saved code, and both test scores?")) return;
  progress = { completed: [], examPassed: false, bestScore: null, pythonExamPassed: false, pythonBestScore: null, drafts: {} };
  saveProgress();
  renderNavigation();
  activeId = lessons[0].id;
  renderLesson();
  showToast("Your course progress has been reset.");
});

const installButton = document.querySelector("#install-app");
let pendingInstallPrompt;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

if (location.protocol !== "file:" && !isStandalone) {
  installButton.hidden = false;
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  pendingInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!pendingInstallPrompt) {
    showToast("Choose Install app in your browser menu to add Fieldnotes to Start.");
    return;
  }
  installButton.disabled = true;
  try {
    await pendingInstallPrompt.prompt();
    const choice = await pendingInstallPrompt.userChoice;
    if (choice.outcome === "accepted") {
      showToast("Fieldnotes is installing. You can open it from Start.");
    }
    pendingInstallPrompt = null;
    installButton.hidden = true;
  } catch (error) {
    console.error("Could not start the Fieldnotes installation prompt.", error);
    showToast("The install prompt could not be opened. Try the browser's Install app menu.");
  } finally {
    installButton.disabled = false;
  }
});

window.addEventListener("appinstalled", () => {
  pendingInstallPrompt = null;
  installButton.hidden = true;
  showToast("Fieldnotes is installed. Launch it from Start.");
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Could not register the Fieldnotes offline app shell.", error);
      showToast("Offline app support could not be enabled. Check the browser console for details.");
    });
  });
}

renderNavigation();
renderLesson();
