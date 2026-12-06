# %% [markdown]
# # RSA and proof of work
#
# Companion to Chapter 13 of *Patterns, Proofs, and Primes*.
# Runs in SageMath or standard Python 3.8 or later, from the first cell.
# The RSA example demonstrates the raw algebra, not a secure encryption scheme.
# The hash puzzle is a bounded classroom experiment, not Bitcoin mining.
# We separately verify Bitcoin's genuine historical genesis header.

# %%
from hashlib import sha256
from math import gcd, ceil, log, log1p
import struct


def rsa_example():
    p, q, e = 61, 53, 17
    n, phi = p * q, (p - 1) * (q - 1)
    d = pow(int(e), -1, int(phi))
    return int(n), int(e), int(d)


n, e, d = rsa_example()
assert (n, e, d) == (3233, 17, 2753)
for message in (0, 1, 65, 61, 53, 3232):
    message = int(message)
    ciphertext = pow(message, e, n)
    recovered = pow(ciphertext, d, n)
    assert recovered == message
    print(message, "->", ciphertext, "->", recovered,
          "gcd(message,n) =", gcd(message, n))
assert all(pow(pow(m, e, n), d, n) == m for m in range(n))
print("Every one of the 3233 residues round-trips, including nonunits.")

# %% [markdown]
# ## Predictable changes to raw RSA
#
# Multiplication of ciphertexts corresponds to multiplication of messages.
# Observe the changed message without using the private exponent to create
# the changed ciphertext. Randomized structured encoding is a separate part
# of real encryption schemes; it is deliberately absent from this example.

# %%
message = 65
ciphertext = pow(int(message), e, n)
changed = ciphertext * pow(2, e, n) % n
assert (ciphertext, changed, pow(changed, d, n)) == (2790, 3017, 130)
print("Public change:", ciphertext, "->", changed,
      "; private decryption:", pow(changed, d, n))
candidate_messages = [10, 20, 30, 40, 50, 65, 70]
lookup = {pow(int(m), e, n): m for m in candidate_messages}
assert lookup[ciphertext] == 65
print("A deterministic small-message dictionary identifies", lookup[ciphertext])

# %% [markdown]
# ## A toy hash puzzle with a strict search budget
#
# Format: an arbitrary byte prefix followed by an eight-byte big-endian
# nonce. This is **not** Bitcoin's 80-byte header format. We also read this
# toy digest as a big-endian integer. Require at least `zero_bits` leading
# zero bits and stop after `max_trials` attempts. A None return means that
# the budget was exhausted. Success on nonce j uses j+1 attempts.

# %%
def double_sha256(data):
    return sha256(sha256(data).digest()).digest()


def mine_toy(prefix, zero_bits=12, max_trials=100000):
    zero_bits, max_trials = int(zero_bits), int(max_trials)
    if not isinstance(prefix, bytes):
        raise ValueError("prefix must be bytes")
    if not 0 <= zero_bits <= 20 or not 1 <= max_trials <= 1000000:
        raise ValueError("Use 0..20 bits and 1..1000000 trials for this lab")
    target = (1 << (256 - zero_bits)) - 1
    for nonce in range(max_trials):
        digest = double_sha256(prefix + nonce.to_bytes(8, "big"))
        if int.from_bytes(digest, "big") <= target:
            return nonce, digest.hex()
    return None


prefix = b"Patterns, Proofs, and Primes: proof of work;"
answer = mine_toy(prefix)
assert answer == (1228, "000e796265fdb14d45ca93a9d355f85c66a06fa008fb949c06ab70a235e3863e")
assert mine_toy(prefix, max_trials=1228) is None
print("Toy result:", answer, "; attempts:", answer[0] + 1)

# %% [markdown]
# ## The probability calculation is a model
#
# Distinct candidate hashes are modeled as independent uniform outputs.
# A target T accepts T+1 possible integers, including zero.
# Neither the expected count nor a 95% budget guarantees success.

# %%
zero_bits = 12
theta = 1.0 / (2 ** zero_bits)
mean_trials = 1.0 / theta
success_by_mean = 1.0 - (1.0 - theta) ** int(mean_trials)
trials_95 = int(ceil(log(0.05) / log1p(-theta)))
assert trials_95 == 12270
print("Expected trials:", mean_trials)
print("Success probability by the mean:", success_by_mean)
print("Trials for at least 95% modeled success:", trials_95)
for suffix in (b"A", b"B", b"C", b"D"):
    result = mine_toy(prefix + suffix)
    print(suffix, "budget exhausted" if result is None else result[0] + 1)

# %% [markdown]
# ### How long until the first hit?
#
# Under the independent uniform-hash model, the chance of at least one hit in $t$ trials is $1-(1-2^{-b})^t$. Mark the median waiting time on the curve for $b=12$ and compare it with the mean. Predict how the curve moves when one more zero bit is required.

# %%
# Website preview
import sys
from importlib.util import find_spec

if "ipykernel" in sys.modules and find_spec("matplotlib") is not None:
    import matplotlib.pyplot as plt
    from math import expm1, log1p
    fig, ax = plt.subplots(figsize=(8,3.5),layout="constrained")
    trials = list(range(0, 16001, 80))
    for bits_required, color, style in ((11,"#a14f36",":"),(12,"#146c70","-"),(13,"#685178","--")):
        log_failure = log1p(-(2.0**(-int(bits_required))))
        ax.plot(trials,[-expm1(t*log_failure) for t in trials],ls=style,color=color,lw=2,
                label=f"{bits_required} zero bits")
    ax.axhline(0.5,color="#778985",lw=0.8)
    ax.set(xlabel="Independent trials",ylabel="Chance of at least one hit",ylim=(0,1.02))
    ax.legend(frameon=False)
    plt.show()

# %% [markdown]
# ## The actual Bitcoin genesis header
#
# The constants are recorded in Bitcoin Core's src/kernel/chainparams.cpp:
# https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp
# Serialization reference:
# https://developer.bitcoin.org/reference/block_chain.html
#
# The four integer fields use little-endian serialization. The previous
# hash and Merkle root below are already in the required internal byte order.
# The final digest is interpreted as a little-endian integer for comparison;
# reverse bytes to obtain the conventional displayed hexadecimal block hash.
# This check does not validate an entire block, its transactions, or a chain.

# %%
version = 1
previous_hash = bytes(32)
merkle_root_internal = bytes.fromhex(
    "3ba3edfd7a7b12b27ac72c3e67768f617fc81bc3888a51323a9fb8aa4b1e5e4a")
timestamp = 1231006505
bits = 0x1d00ffff
nonce = 2083236893
header = (struct.pack("<I", int(version)) + previous_hash + merkle_root_internal
          + struct.pack("<III", int(timestamp), int(bits), int(nonce)))
assert len(header) == 80
digest = double_sha256(header)
display_hash = digest[::-1].hex()
expected_genesis_hash = (
    "000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f")
assert display_hash == expected_genesis_hash

# Decode this particular positive compact target. This is not a general
# consensus target validator (which must also reject invalid encodings,
# enforce limits, and check the required target in its chain context).
coefficient, exponent = bits & 0x007fffff, bits >> 24
assert (coefficient, exponent) == (65535, 29)
genesis_target = int(coefficient) << int(8 * (exponent - 3))
hash_integer = int.from_bytes(digest, "little")
assert hash_integer == int(display_hash, 16)
assert hash_integer <= genesis_target
work = (1 << 256) // (genesis_target + 1)
assert work == 4295032833
print("Genesis header bytes:", header.hex())
print("Displayed block hash:", display_hash)
print("Target:", hex(genesis_target))
print("Hash <= target:", hash_integer <= genesis_target)
print("Target-based chain-work contribution:", work)

# %% [markdown]
# ## Questions to take back to the proof
#
# 1. Which step of the RSA proof handles a message divisible by p?
# 2. Why does easy primality testing not give a factorization of an RSA modulus?
# 3. Why does repeating the same header not create independent trials?
# 4. Why does raising nBits to an unauthorized target not make a valid block?
# 5. Why does a lucky very small hash earn the same work as any other passing
#    hash at the same required target?
# 6. Which part authorizes a spend: a signature, encryption, or proof of work?
